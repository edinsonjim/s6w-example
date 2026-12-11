use laravel::event::Event;

use crate::models::{Photo, PhotoStatus};

#[derive(Event)]
#[event(broadcast(public = "photos"))]
pub struct PhotoStatusUpdated {
    #[event(rename = "id")]
    pub photo_id: u64,
    pub status: PhotoStatus,
    pub thumbnail_url: Option<String>,
    pub error_message: Option<String>,
}

impl PhotoStatusUpdated {
    pub fn from_photo(photo: &Photo) -> Self {
        Self {
            photo_id: photo.id,
            status: photo.status,
            thumbnail_url: photo.thumbnail_path.as_deref().map(public_photo_url),
            error_message: photo.error_message.clone(),
        }
    }
}

fn public_photo_url(photo_path: &str) -> String {
    format!("/storage/{photo_path}")
}
