use laravel::broadcast::Channel;
use laravel::http::UploadedFile;
use laravel::inertia::{self, Page, props};
use laravel::prelude::*;
use laravel::storage;

use crate::events::PhotoStatusUpdated;
use crate::jobs::ProcessPhotoThumbnail;
use crate::models::Photo;

#[laravel::input]
#[validate(anyone)]
pub struct PhotoUpload {
    #[validate(required, mimes("jpg", "jpeg", "png", "webp"), max_kilobytes(5120), max_items(20))]
    pub photos: Vec<UploadedFile>,
}

pub async fn index() -> laravel::Result<Page> {
    Ok(inertia::render("Photos/Index", props! {
        photos => inertia::lazy(async || {
            Photo::query()
                .order_by(Photo::created_at.desc())
                .order_by(Photo::id.desc())
                .get()
                .await
        })
        .live(inertia::on_channel::<PhotoStatusUpdated>(Channel::public("photos")?)),
    }))
}

pub async fn store(Valid(upload): Valid<PhotoUpload>) -> laravel::Result<Redirect> {
    let mut photo_creates = Vec::with_capacity(upload.photos.len());

    for uploaded_photo in upload.photos {
        let original_path = uploaded_photo.store("photos").disk("public").await?;

        photo_creates.push(
            Photo::create()
                .original_name(uploaded_photo.client_name())
                .original_path(original_path),
        );
    }

    let created_photos: Vec<Photo> = Photo::query().create_many(photo_creates).await?;

    for photo in created_photos {
        ProcessPhotoThumbnail { photo }.dispatch().await?;
    }

    Ok(Redirect::back())
}

pub async fn destroy(photo: Photo) -> laravel::Result<Redirect> {
    let disk = storage::disk("public")?;

    disk.delete(&photo.original_path).await?;

    if let Some(thumbnail_path) = &photo.thumbnail_path {
        disk.delete(thumbnail_path).await?;
    }

    photo.delete().await?;

    Ok(Redirect::back())
}
