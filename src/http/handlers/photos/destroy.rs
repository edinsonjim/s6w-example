use laravel::prelude::*;
use laravel::storage;

use crate::models::Photo;

pub async fn destroy(photo: Photo) -> laravel::Result<Redirect> {
    let disk = storage::disk("public")?;

    disk.delete(&photo.original_path).await?;

    if let Some(thumbnail_path) = &photo.thumbnail_path {
        disk.delete(thumbnail_path).await?;
    }

    photo.delete().await?;

    Ok(Redirect::back())
}
