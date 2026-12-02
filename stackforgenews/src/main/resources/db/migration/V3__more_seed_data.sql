-- ============================================================================
-- V3__more_seed_data.sql - Additional seed data across all 14 tables
-- ============================================================================

-- Sub-categories
INSERT INTO categories (name, slug, parent_category_id) VALUES
    ('Southeast Asia', 'southeast-asia', (SELECT category_id FROM categories WHERE slug = 'asia')),
    ('East Asia', 'east-asia', (SELECT category_id FROM categories WHERE slug = 'asia')),
    ('Markets', 'markets', (SELECT category_id FROM categories WHERE slug = 'business')),
    ('Startups', 'startups', (SELECT category_id FROM categories WHERE slug = 'business'))
ON CONFLICT (slug) DO NOTHING;

-- Additional Users (Password for all: Admin123!)
INSERT INTO users (email, password_hash, full_name, role, preferred_edition_id) VALUES
    (
        'editor@stackforgenews.com',
        '$2a$10$Z.O7sm.dX9GL9VJOeCrLNO/dokKiyNqjcSIxROREF15NDW7dTHAoS',
        'Elena Lim (Editor)',
        'EDITOR',
        (SELECT edition_id FROM editions WHERE name = 'Singapore')
    ),
    (
        'reader@stackforgenews.com',
        '$2a$10$Z.O7sm.dX9GL9VJOeCrLNO/dokKiyNqjcSIxROREF15NDW7dTHAoS',
        'Alex Chen (Reader)',
        'USER',
        (SELECT edition_id FROM editions WHERE name = 'Asia')
    )
ON CONFLICT (email) DO NOTHING;

-- Additional Articles (World, Indonesia, Explainer, Visual Story, Sponsored)
INSERT INTO articles (title, slug, summary, content, content_type, featured_image_url, is_top_story, is_breaking, category_id, author_id, status)
VALUES
    (
        'Indonesia Accelerates Nusantara Smart-City Transit Network',
        'indonesia-nusantara-smart-city-transit',
        'New electric rail and autonomous shuttle corridors enter testing phase in East Kalimantan.',
        'Indonesian infrastructure planners unveiled the first phase of Nusantara''s zero-emission transit backbone, integrating solar microgrids with high-frequency commuter lines.',
        'news',
        'https://images.unsplash.com/photo-1555899434-94d1368aa7af?auto=format&fit=crop&w=1200&q=80',
        true,
        false,
        (SELECT category_id FROM categories WHERE slug = 'asia'),
        (SELECT author_id FROM authors WHERE full_name = 'Rachel Tan'),
        'published'
    ),
    (
        'Explainer: How Subsea Cables Power Asia''s Cloud & AI Boom',
        'explainer-subsea-cables-asia-cloud-ai',
        'Over 95% of intercontinental internet traffic travels through fiber-optic cables on the ocean floor.',
        'From Singapore to Tokyo and Jakarta, new high-capacity subsea cables are being laid to support low-latency AI inference and financial clearing across the Indo-Pacific.',
        'explainer',
        'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80',
        true,
        false,
        (SELECT category_id FROM categories WHERE slug = 'tech'),
        (SELECT author_id FROM authors WHERE full_name = 'Marcus Lim'),
        'published'
    ),
    (
        'Global Central Banks Weigh Rate Paths Ahead of 2027 Outlook',
        'global-central-banks-rate-paths-2027',
        'Policy divergence between the Fed, ECB, and Bank of Japan keeps currency markets active.',
        'Economists expect gradual policy normalization across major economies as services inflation cools while industrial investment picks up.',
        'news',
        'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=1200&q=80',
        true,
        false,
        (SELECT category_id FROM categories WHERE slug = 'world'),
        (SELECT author_id FROM authors WHERE full_name = 'Rachel Tan'),
        'published'
    ),
    (
        'Building Resilient Supply Chains Across the Indo-Pacific',
        'building-resilient-supply-chains-indo-pacific',
        'Sponsored Feature: How regional manufacturers are adopting real-time digital twins.',
        'Leading logistics operators across Southeast Asia are deploying predictive analytics and port automation to cut transit times by up to 22 percent.',
        'sponsored',
        'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
        false,
        false,
        (SELECT category_id FROM categories WHERE slug = 'business'),
        (SELECT author_id FROM authors WHERE full_name = 'Siti Rahma'),
        'published'
    )
ON CONFLICT (slug) DO NOTHING;

INSERT INTO article_editions (article_id, edition_id)
SELECT a.article_id, e.edition_id
FROM articles a
CROSS JOIN editions e
ON CONFLICT DO NOTHING;

INSERT INTO article_tags (article_id, tag_id)
SELECT a.article_id, t.tag_id
FROM articles a
JOIN tags t ON t.name IN ('ASEAN', 'Climate', 'Semiconductors')
ON CONFLICT DO NOTHING;

-- Additional Podcast Episodes
INSERT INTO podcast_episodes (podcast_id, title, audio_url, duration_minutes)
SELECT p.podcast_id, 'Inside Southeast Asia''s Semiconductor Supply Chain', 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3', 31
FROM podcasts p WHERE p.show_title = 'Deep Dive'
AND NOT EXISTS (SELECT 1 FROM podcast_episodes WHERE title = 'Inside Southeast Asia''s Semiconductor Supply Chain');

-- Bookmarks for reader@stackforgenews.com
INSERT INTO bookmarks (user_id, article_id, episode_id)
SELECT
    (SELECT user_id FROM users WHERE email = 'reader@stackforgenews.com'),
    (SELECT article_id FROM articles WHERE slug = 'asean-tech-summit-2026-ai-pact'),
    NULL
WHERE NOT EXISTS (
    SELECT 1 FROM bookmarks b
    JOIN users u ON b.user_id = u.user_id
    WHERE u.email = 'reader@stackforgenews.com'
);

INSERT INTO bookmarks (user_id, article_id, episode_id)
SELECT
    (SELECT user_id FROM users WHERE email = 'reader@stackforgenews.com'),
    NULL,
    (SELECT episode_id FROM podcast_episodes WHERE title = 'Navigating Asia Tech Valuations in 2026' LIMIT 1)
WHERE NOT EXISTS (
    SELECT 1 FROM bookmarks b
    JOIN users u ON b.user_id = u.user_id
    WHERE u.email = 'reader@stackforgenews.com' AND b.episode_id IS NOT NULL
);

-- Newsletter Subscriptions
INSERT INTO newsletter_subscriptions (email, user_id, newsletter_type)
SELECT
    'reader@stackforgenews.com',
    (SELECT user_id FROM users WHERE email = 'reader@stackforgenews.com'),
    'daily_digest'
WHERE NOT EXISTS (
    SELECT 1 FROM newsletter_subscriptions WHERE email = 'reader@stackforgenews.com' AND newsletter_type = 'daily_digest'
);

INSERT INTO newsletter_subscriptions (email, user_id, newsletter_type)
SELECT
    'editor@stackforgenews.com',
    (SELECT user_id FROM users WHERE email = 'editor@stackforgenews.com'),
    'asia_weekly'
WHERE NOT EXISTS (
    SELECT 1 FROM newsletter_subscriptions WHERE email = 'editor@stackforgenews.com' AND newsletter_type = 'asia_weekly'
);

-- Additional Ads (in_article and footer)
INSERT INTO advertisements (title, advertiser_name, image_url, target_url, placement, edition_id, start_date, end_date, is_active)
VALUES
    (
        'Next-Gen Fintech Banking for ASEAN',
        'Meridian Bank',
        'https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=1200&q=80',
        'https://example.com/meridian',
        'in_article',
        NULL,
        CURRENT_TIMESTAMP - INTERVAL '1 day',
        CURRENT_TIMESTAMP + INTERVAL '90 days',
        true
    ),
    (
        'Fly Direct Across 40+ Asian Cities',
        'Pacific Air',
        'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=80',
        'https://example.com/pacificair',
        'footer',
        NULL,
        CURRENT_TIMESTAMP - INTERVAL '1 day',
        CURRENT_TIMESTAMP + INTERVAL '90 days',
        true
    );
