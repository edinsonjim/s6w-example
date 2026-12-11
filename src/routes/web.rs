use laravel::prelude::*;

use crate::http::handlers::photos;

pub fn routes(route: &mut Router) {
    route.get("/", photos::index);
    route.post("/photos", photos::store);
    route.delete("/photos/{photo}", photos::destroy);

    route.fallback(async || laravel::abort(404));
}
