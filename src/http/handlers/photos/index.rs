use laravel::broadcast::Channel;
use laravel::inertia::{self, Page, props};

use crate::events::PhotoStatusUpdated;
use crate::models::Photo;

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
