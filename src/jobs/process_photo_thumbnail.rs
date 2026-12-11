use image::{DynamicImage, ImageFormat, imageops::FilterType};
use laravel::model::update;
use laravel::queue::{Queueable, job};
use laravel::storage;

use crate::events::PhotoStatusUpdated;
use crate::models::{Photo, PhotoStatus};

const THUMBNAIL_MAX_WIDTH: u32 = 400;

#[derive(Queueable)]
pub struct ProcessPhotoThumbnail {
    pub photo: Photo,
}

#[job]
impl ProcessPhotoThumbnail {
    pub async fn handle(self) -> laravel::Result<()> {
        let mut photo = self.photo;

        update!(photo { status: PhotoStatus::Processing }).await?;
        PhotoStatusUpdated::from_photo(&photo).dispatch().await?;

        match generate_thumbnail(&photo).await {
            Ok(thumbnail_path) => update!(photo { status: PhotoStatus::Ready, thumbnail_path: Some(thumbnail_path) }).await?,
            Err(error) => update!(photo { status: PhotoStatus::Failed, error_message: Some(error.to_string()) }).await?,
        }

        PhotoStatusUpdated::from_photo(&photo).dispatch().await?;

        Ok(())
    }
}

async fn generate_thumbnail(photo: &Photo) -> laravel::Result<String> {
    let original_image = decoded_original(photo).await?;
    let thumbnail_image = scaled_to_max_width(&original_image, THUMBNAIL_MAX_WIDTH);
    let thumbnail_path = thumbnail_storage_path(&photo.original_path);

    storage::disk("public")?
        .put(&thumbnail_path, encoded_webp(&thumbnail_image)?)
        .await?;

    Ok(thumbnail_path)
}

async fn decoded_original(photo: &Photo) -> laravel::Result<DynamicImage> {
    let original_bytes = storage::disk("public")?.get(&photo.original_path).await?;

    Ok(image::load_from_memory(&original_bytes)?)
}

fn scaled_to_max_width(original_image: &DynamicImage, max_width: u32) -> DynamicImage {
    let original_dimensions = (original_image.width(), original_image.height());
    let (thumbnail_width, thumbnail_height) = thumbnail_dimensions(original_dimensions, max_width);

    original_image.resize_exact(thumbnail_width, thumbnail_height, FilterType::Lanczos3)
}

fn encoded_webp(image: &DynamicImage) -> laravel::Result<Vec<u8>> {
    let mut webp_bytes = Vec::new();
    image.write_to(&mut std::io::Cursor::new(&mut webp_bytes), ImageFormat::WebP)?;

    Ok(webp_bytes)
}

fn thumbnail_dimensions((original_width, original_height): (u32, u32), max_width: u32) -> (u32, u32) {
    if original_width <= max_width {
        return (original_width, original_height);
    }

    let thumbnail_height = ((original_height as f64 / original_width as f64) * max_width as f64).round() as u32;

    (max_width, thumbnail_height.max(1))
}

fn thumbnail_storage_path(original_path: &str) -> String {
    let original_stem = std::path::Path::new(original_path)
        .file_stem()
        .and_then(|stem| stem.to_str())
        .unwrap_or("thumbnail");

    format!("thumbnails/{original_stem}.webp")
}
