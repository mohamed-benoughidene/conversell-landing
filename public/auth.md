# Conversell Agent Authentication

Conversell is a WordPress plugin for WooCommerce stores. The landing page at `conversell.tech` is a marketing site with no protected APIs.

## Plugin API

The Conversell WordPress plugin exposes REST API endpoints via the WordPress REST API and webhooks for WooCommerce events. Authentication for these is handled via standard WordPress mechanisms (nonces for admin actions, WooCommerce webhook secrets).

## Convex Backend

The AI backend runs on Convex and is not publicly accessible. Agent interactions with store visitors happen through the embeddable chat widget, not through the landing page.

## Contact

For API access inquiries: support@notifications.conversell.tech
