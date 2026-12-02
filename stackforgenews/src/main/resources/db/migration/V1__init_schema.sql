-- ============================================================================
-- CNA NEWS PORTAL - FULL POSTGRESQL SCHEMA (AWS S3 + ADS READY)
-- Database: stackforge_news_db
-- ============================================================================

-- 1. EDITIONS (Asia, Singapore, Indonesia, World)
CREATE TABLE editions (
    edition_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE,
    region_code VARCHAR(10) NOT NULL
);

-- 2. CATEGORIES (Self-referencing for Main Menu & Sub-menus)
CREATE TABLE categories (
    category_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    slug VARCHAR(100) NOT NULL UNIQUE,
    parent_category_id INT NULL,
    CONSTRAINT fk_category_parent
        FOREIGN KEY (parent_category_id) REFERENCES categories(category_id)
        ON DELETE SET NULL
);

-- 3. AUTHORS (Journalists, Correspondents, Guest Columnists)
CREATE TABLE authors (
    author_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    full_name VARCHAR(150) NOT NULL,
    role_title VARCHAR(100) NOT NULL,
    bio TEXT,
    profile_image_url TEXT,
    profile_image_key VARCHAR(255)
);

-- 4. ARTICLES (News, Commentaries, Explainers, Visual Stories, Branded/Sponsored)
CREATE TABLE articles (
    article_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) NOT NULL UNIQUE,
    summary TEXT NOT NULL,
    content TEXT NOT NULL,
    content_type VARCHAR(30) DEFAULT 'news'
        CHECK (content_type IN ('news', 'commentary', 'explainer', 'visual_story', 'live_blog', 'sponsored')),
    featured_image_url TEXT,
    featured_image_key VARCHAR(255),
    is_top_story BOOLEAN DEFAULT FALSE,
    is_breaking BOOLEAN DEFAULT FALSE,
    category_id INT NOT NULL,
    author_id INT NOT NULL,
    published_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    status VARCHAR(20) DEFAULT 'published'
        CHECK (status IN ('draft', 'published', 'archived')),
    CONSTRAINT fk_article_category
        FOREIGN KEY (category_id) REFERENCES categories(category_id)
        ON DELETE RESTRICT,
    CONSTRAINT fk_article_author
        FOREIGN KEY (author_id) REFERENCES authors(author_id)
        ON DELETE RESTRICT
);

-- 5. ARTICLE_EDITIONS (Many-to-Many bridge between Articles and Editions)
CREATE TABLE article_editions (
    article_id INT NOT NULL,
    edition_id INT NOT NULL,
    PRIMARY KEY (article_id, edition_id),
    CONSTRAINT fk_ae_article
        FOREIGN KEY (article_id) REFERENCES articles(article_id)
        ON DELETE CASCADE,
    CONSTRAINT fk_ae_edition
        FOREIGN KEY (edition_id) REFERENCES editions(edition_id)
        ON DELETE CASCADE
);

-- 6. TAGS (Trending Topics)
CREATE TABLE tags (
    tag_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    is_trending BOOLEAN DEFAULT FALSE
);

-- 7. ARTICLE_TAGS (Many-to-Many bridge between Articles and Tags)
CREATE TABLE article_tags (
    article_id INT NOT NULL,
    tag_id INT NOT NULL,
    PRIMARY KEY (article_id, tag_id),
    CONSTRAINT fk_at_article
        FOREIGN KEY (article_id) REFERENCES articles(article_id)
        ON DELETE CASCADE,
    CONSTRAINT fk_at_tag
        FOREIGN KEY (tag_id) REFERENCES tags(tag_id)
        ON DELETE CASCADE
);

-- 8. VIDEOS_AND_SHORTS (CNA Shorts, News Reports, Documentaries, Live)
CREATE TABLE videos_and_shorts (
    video_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    video_url TEXT NOT NULL,
    video_s3_key VARCHAR(255),
    thumbnail_url TEXT,
    thumbnail_s3_key VARCHAR(255),
    duration_seconds INT NOT NULL,
    video_type VARCHAR(30) DEFAULT 'short'
        CHECK (video_type IN ('short', 'news_report', 'documentary', 'live_stream')),
    category_id INT NOT NULL,
    published_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_video_category
        FOREIGN KEY (category_id) REFERENCES categories(category_id)
        ON DELETE RESTRICT
);

-- 9. PODCASTS (Shows like Money Talks, Deep Dive)
CREATE TABLE podcasts (
    podcast_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    show_title VARCHAR(150) NOT NULL UNIQUE,
    description TEXT,
    cover_image_url TEXT,
    cover_image_key VARCHAR(255)
);

-- 10. PODCAST_EPISODES
CREATE TABLE podcast_episodes (
    episode_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    podcast_id INT NOT NULL,
    title VARCHAR(255) NOT NULL,
    audio_url TEXT NOT NULL,
    audio_s3_key VARCHAR(255),
    duration_minutes INT NOT NULL,
    published_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_episode_podcast
        FOREIGN KEY (podcast_id) REFERENCES podcasts(podcast_id)
        ON DELETE CASCADE
);

-- 11. USERS (Registered readers, editors, admins)
CREATE TABLE users (
    user_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    email VARCHAR(150) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(150) NOT NULL,
    role VARCHAR(20) NOT NULL DEFAULT 'USER'
        CHECK (role IN ('USER', 'EDITOR', 'ADMIN')),
    preferred_edition_id INT DEFAULT 1,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_user_edition
        FOREIGN KEY (preferred_edition_id) REFERENCES editions(edition_id)
        ON DELETE SET NULL
);

-- 12. BOOKMARKS (Saved articles or podcast episodes for "My Feed")
CREATE TABLE bookmarks (
    bookmark_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_id INT NOT NULL,
    article_id INT NULL,
    episode_id INT NULL,
    saved_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_bookmark_user
        FOREIGN KEY (user_id) REFERENCES users(user_id)
        ON DELETE CASCADE,
    CONSTRAINT fk_bookmark_article
        FOREIGN KEY (article_id) REFERENCES articles(article_id)
        ON DELETE CASCADE,
    CONSTRAINT fk_bookmark_episode
        FOREIGN KEY (episode_id) REFERENCES podcast_episodes(episode_id)
        ON DELETE CASCADE
);

-- 13. NEWSLETTER_SUBSCRIPTIONS
CREATE TABLE newsletter_subscriptions (
    subscription_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    email VARCHAR(150) NOT NULL,
    user_id INT NULL,
    newsletter_type VARCHAR(30) NOT NULL
        CHECK (newsletter_type IN ('daily_digest', 'asia_weekly', 'business_brief')),
    subscribed_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_newsletter_user
        FOREIGN KEY (user_id) REFERENCES users(user_id)
        ON DELETE SET NULL
);

-- 14. ADVERTISEMENTS (Banners, Sidebar Ads, In-Article Ads)
CREATE TABLE advertisements (
    ad_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    advertiser_name VARCHAR(150) NOT NULL,
    image_url TEXT NOT NULL,
    image_s3_key VARCHAR(255),
    target_url TEXT NOT NULL,
    placement VARCHAR(30) NOT NULL
        CHECK (placement IN ('top_banner', 'sidebar', 'in_article', 'between_sections', 'footer')),
    edition_id INT NULL,
    category_id INT NULL,
    start_date TIMESTAMP WITH TIME ZONE NOT NULL,
    end_date TIMESTAMP WITH TIME ZONE NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    impressions_count BIGINT DEFAULT 0,
    clicks_count BIGINT DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_ad_edition
        FOREIGN KEY (edition_id) REFERENCES editions(edition_id)
        ON DELETE SET NULL,
    CONSTRAINT fk_ad_category
        FOREIGN KEY (category_id) REFERENCES categories(category_id)
        ON DELETE SET NULL,
    CONSTRAINT chk_ad_dates CHECK (end_date > start_date)
);

-- ============================================================================
-- PERFORMANCE INDEXES
-- ============================================================================
CREATE INDEX idx_articles_category ON articles(category_id);
CREATE INDEX idx_articles_author ON articles(author_id);
CREATE INDEX idx_articles_published_status ON articles(status, published_at DESC);
CREATE INDEX idx_videos_category ON videos_and_shorts(category_id);
CREATE INDEX idx_bookmarks_user ON bookmarks(user_id);
CREATE INDEX idx_ads_active_placement ON advertisements(placement, is_active, start_date, end_date);
