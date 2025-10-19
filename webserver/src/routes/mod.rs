use auth::auth_middleware;
use axum::{http::HeaderValue, middleware, Router};
use toodeloo_tank::pg::Tank;
use tower_http::{cors::{Any, CorsLayer}, services::{ServeDir, ServeFile}};
use tracing::*;

mod auth;
mod lists;
mod tasks;
mod users;

pub type RouterType = Router<Tank>;

static FRONTEND_URL: &str = "http://localhost:5173";

pub async fn create_router(tank: Tank) -> Router {
    let cors = CorsLayer::very_permissive();

    Router::new()
        // Users
        .nest("/api/users", users::routes())
        .nest("/api/lists", lists::routes())
        .nest("/api/tasks", tasks::routes())
        .nest("/auth/discord", auth::discord::routes())
        // Lists
        // Tasks
        // State
        .with_state(tank.clone())
        // Middleware
        .layer(middleware::from_fn_with_state(
            tank.clone(),
            auth_middleware,
        ))
        // Serve react app
        .fallback_service(ServeDir::new("frontend-react/dist")
            .fallback(ServeFile::new("frontend-react/dist/index.html"))
        )
        .layer(cors)
}

pub async fn todo_route() {
    error!("!! HIT TODO ROUTE !!");
}
