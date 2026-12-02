-- ============================================================================
-- STACKFORGE NEWS - SAMPLE SEED DATA
-- ============================================================================

-- 1. EDITIONS
INSERT INTO editions (name, region_code) VALUES
    ('Asia', 'ASIA'),
    ('Singapore', 'SG'),
    ('Indonesia', 'ID'),
    ('World', 'WLD')
ON CONFLICT (name) DO NOTHING;

-- 2. CATEGORIES
INSERT INTO categories (name, slug, parent_category_id) VALUES
    ('Asia', 'asia', NULL),
    ('Singapore', 'singapore', NULL),
    ('World', 'world', NULL),
    ('Business', 'business', NULL),
    ('Tech', 'tech', NULL),
    ('Commentary', 'commentary', NULL)
ON CONFLICT (slug) DO NOTHING;

-- 3. AUTHORS
INSERT INTO authors (full_name, role_title, bio) VALUES
    ('Rachel Tan', 'Senior Asia Correspondent', 'Covers regional economics, trade, and technology policy across Southeast Asia.'),
    ('Marcus Lim', 'Technology Editor', 'Reports on AI infrastructure, semiconductors, and digital transformation.'),
    ('Siti Rahma', 'Commentary Columnist', 'Writes analysis on ASEAN geopolitics and sustainable development.');

-- 4. TAGS
INSERT INTO tags (name, is_trending) VALUES
    ('AI', true),
    ('ASEAN', true),
    ('Markets', true),
    ('Climate', true),
    ('Semiconductors', false)
ON CONFLICT (name) DO NOTHING;

-- 5. ARTICLES
INSERT INTO articles (title, slug, summary, content, content_type, featured_image_url, is_top_story, is_breaking, category_id, author_id, status)
VALUES
    (
        'ASEAN Tech Summit 2026 Unveils Regional AI Infrastructure Pact',
        'asean-tech-summit-2026-ai-pact',
        'Southeast Asian leaders agree on cross-border compute corridors and shared AI safety standards.',
        'Leaders from across ASEAN announced a landmark regional AI infrastructure agreement today in Singapore, committing to shared clean-energy data center standards and cross-border research fellowships.',
        'news',
        'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
        true,
        true,
        (SELECT category_id FROM categories WHERE slug = 'tech'),
        (SELECT author_id FROM authors WHERE full_name = 'Marcus Lim'),
        'published'
    ),
    (
        'Singapore Central Bank Signals Steady Policy Amid Resilient Growth',
        'singapore-central-bank-steady-policy',
        'Core inflation eases while manufacturing and financial services continue to expand.',
        'Singapore''s monetary authority maintained its current policy band, citing steady export demand and moderating consumer price pressures across key sectors.',
        'news',
        'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1200&q=80',
        true,
        false,
        (SELECT category_id FROM categories WHERE slug = 'singapore'),
        (SELECT author_id FROM authors WHERE full_name = 'Rachel Tan'),
        'published'
    ),
    (
        'Asia Markets Rally as Semiconductor Exports Hit Record Quarter',
        'asia-markets-rally-semiconductor-exports',
        'Chipmakers across Taiwan, South Korea, and Malaysia report strong Q4 order books.',
        'Regional equities climbed broadly on Thursday following stronger-than-expected customs data showing surging demand for AI accelerators and high-bandwidth memory.',
        'news',
        'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1200&q=80',
        true,
        false,
        (SELECT category_id FROM categories WHERE slug = 'business'),
        (SELECT author_id FROM authors WHERE full_name = 'Rachel Tan'),
        'published'
    ),
    (
        'Why Southeast Asia''s Green Grid Is the Defining Investment Story of the Decade',
        'southeast-asia-green-grid-investment-story',
        'Cross-border renewable interconnects are reshaping industrial competitiveness across ASEAN.',
        'As multinational manufacturers seek low-carbon power at scale, regional grid integration between Malaysia, Singapore, and Indonesia is moving from blueprint to reality.',
        'commentary',
        'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1200&q=80',
        false,
        false,
        (SELECT category_id FROM categories WHERE slug = 'commentary'),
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
JOIN tags t ON t.name IN ('AI', 'ASEAN', 'Markets')
ON CONFLICT DO NOTHING;

-- 6. VIDEOS & SHORTS
INSERT INTO videos_and_shorts (title, video_url, thumbnail_url, duration_seconds, video_type, category_id)
VALUES
    (
        '60 Seconds: Inside Singapore''s New AI Compute Hub',
        'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
        'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80',
        58,
        'short',
        (SELECT category_id FROM categories WHERE slug = 'tech')
    ),
    (
        'ASEAN Trade Corridors Explained in 90 Seconds',
        'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
        'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80',
        90,
        'short',
        (SELECT category_id FROM categories WHERE slug = 'business')
    ),
    (
        'Special Report: Asia''s Clean Energy Transition',
        'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
        'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80',
        420,
        'news_report',
        (SELECT category_id FROM categories WHERE slug = 'asia')
    );

-- 7. PODCASTS & EPISODES
INSERT INTO podcasts (show_title, description, cover_image_url) VALUES
    ('Money Talks', 'Weekly insights on personal finance, markets, and Asia''s economy.', 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&w=800&q=80'),
    ('Deep Dive', 'In-depth conversations on geopolitics, society, and technology.', 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=800&q=80')
ON CONFLICT (show_title) DO NOTHING;

INSERT INTO podcast_episodes (podcast_id, title, audio_url, duration_minutes)
SELECT p.podcast_id, 'Navigating Asia Tech Valuations in 2026', 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', 24
FROM podcasts p WHERE p.show_title = 'Money Talks'
AND NOT EXISTS (SELECT 1 FROM podcast_episodes WHERE title = 'Navigating Asia Tech Valuations in 2026');

-- 8. DEFAULT ADMIN USER (Email: admin@stackforgenews.com | Password: Admin123!)
INSERT INTO users (email, password_hash, full_name, role, preferred_edition_id)
VALUES (
    'admin@stackforgenews.com',
    '$2a$10$Z.O7sm.dX9GL9VJOeCrLNO/dokKiyNqjcSIxROREF15NDW7dTHAoS',
    'STACKFORGE Admin',
    'ADMIN',
    (SELECT edition_id FROM editions WHERE name = 'Asia')
)
ON CONFLICT (email) DO NOTHING;

-- 9. SAMPLE ADVERTISEMENTS
INSERT INTO advertisements (title, advertiser_name, image_url, target_url, placement, edition_id, start_date, end_date, is_active)
VALUES
    (
        'Cloud Infrastructure for Modern Newsrooms',
        'StackCloud Asia',
        'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80',
        'https://example.com/stackcloud',
        'top_banner',
        NULL,
        CURRENT_TIMESTAMP - INTERVAL '1 day',
        CURRENT_TIMESTAMP + INTERVAL '90 days',
        true
    ),
    (
        'Invest in ASEAN Clean Energy',
        'GreenGrid Partners',
        'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=600&q=80',
        'https://example.com/greengrid',
        'sidebar',
        NULL,
        CURRENT_TIMESTAMP - INTERVAL '1 day',
        CURRENT_TIMESTAMP + INTERVAL '90 days',
        true
    );
