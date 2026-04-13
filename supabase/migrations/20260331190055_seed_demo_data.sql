/*
  # Seed Demo Data

  Inserts placeholder portfolio content so the website has content to display.
  - 6 projects across different categories
  - Images for each project
  - Results/metrics
  - Videos
  - Testimonials
*/

INSERT INTO projects (title, description, category, thumbnail_url, client_name, project_date, is_featured, sort_order) VALUES
  ('Luxe Beauty Brand Launch', 'Complete social media strategy and content creation for a luxury beauty brand launch across Instagram and TikTok.', 'branding', 'https://images.pexels.com/photos/3373736/pexels-photo-3373736.jpeg?auto=compress&cs=tinysrgb&w=800', 'Luxe Beauty Co.', '2025-11-15', true, 1),
  ('Cafe Noir Digital Presence', 'Built an engaging social media presence from scratch for an artisanal coffee shop chain.', 'social-media', 'https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=800', 'Cafe Noir', '2025-09-20', true, 2),
  ('FitLife App Campaign', 'Multi-platform campaign driving app downloads through influencer partnerships and viral content.', 'campaigns', 'https://images.pexels.com/photos/4498362/pexels-photo-4498362.jpeg?auto=compress&cs=tinysrgb&w=800', 'FitLife', '2025-08-10', false, 3),
  ('Wanderlust Travel Content', 'Curated visual storytelling for a travel agency, increasing bookings through aspirational content.', 'content', 'https://images.pexels.com/photos/1371360/pexels-photo-1371360.jpeg?auto=compress&cs=tinysrgb&w=800', 'Wanderlust Travel', '2025-07-05', true, 4),
  ('Pet Paradise Rebrand', 'Complete social media rebrand for a pet supplies store, featuring user-generated content campaigns.', 'branding', 'https://images.pexels.com/photos/1404819/pexels-photo-1404819.jpeg?auto=compress&cs=tinysrgb&w=800', 'Pet Paradise', '2025-06-18', false, 5),
  ('Neon Nights Festival', 'Social media coverage and real-time content creation for a music festival spanning 3 days.', 'campaigns', 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=800', 'Neon Nights Fest', '2025-05-22', true, 6);

INSERT INTO project_images (project_id, image_url, caption, sort_order)
SELECT p.id, img.image_url, img.caption, img.sort_order
FROM projects p
CROSS JOIN LATERAL (
  VALUES
    ('https://images.pexels.com/photos/3373736/pexels-photo-3373736.jpeg?auto=compress&cs=tinysrgb&w=800', 'Brand identity design', 1),
    ('https://images.pexels.com/photos/3373739/pexels-photo-3373739.jpeg?auto=compress&cs=tinysrgb&w=800', 'Social media grid', 2),
    ('https://images.pexels.com/photos/2533266/pexels-photo-2533266.jpeg?auto=compress&cs=tinysrgb&w=800', 'Campaign results', 3)
) AS img(image_url, caption, sort_order)
WHERE p.title = 'Luxe Beauty Brand Launch';

INSERT INTO project_images (project_id, image_url, caption, sort_order)
SELECT p.id, img.image_url, img.caption, img.sort_order
FROM projects p
CROSS JOIN LATERAL (
  VALUES
    ('https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=800', 'Coffee photography', 1),
    ('https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=800', 'Instagram stories', 2),
    ('https://images.pexels.com/photos/1309778/pexels-photo-1309778.jpeg?auto=compress&cs=tinysrgb&w=800', 'Content calendar', 3)
) AS img(image_url, caption, sort_order)
WHERE p.title = 'Cafe Noir Digital Presence';

INSERT INTO results (metric_label, metric_value, description, image_url, sort_order) VALUES
  ('Followers Gained', '150K+', 'Organic follower growth across all managed accounts in 2025.', 'https://images.pexels.com/photos/5926382/pexels-photo-5926382.jpeg?auto=compress&cs=tinysrgb&w=800', 1),
  ('Engagement Rate', '8.5%', 'Average engagement rate, 3x above industry standard.', 'https://images.pexels.com/photos/5926389/pexels-photo-5926389.jpeg?auto=compress&cs=tinysrgb&w=800', 2),
  ('Content Pieces', '2,400+', 'Total pieces of content created and published.', 'https://images.pexels.com/photos/4050315/pexels-photo-4050315.jpeg?auto=compress&cs=tinysrgb&w=800', 3),
  ('Revenue Generated', '$500K+', 'Direct revenue attributed to social media campaigns.', 'https://images.pexels.com/photos/7567443/pexels-photo-7567443.jpeg?auto=compress&cs=tinysrgb&w=800', 4),
  ('Viral Posts', '35+', 'Posts that reached over 1M impressions organically.', 'https://images.pexels.com/photos/6953870/pexels-photo-6953870.jpeg?auto=compress&cs=tinysrgb&w=800', 5),
  ('Brands Managed', '20+', 'Total number of brands managed across multiple industries.', 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800', 6);

INSERT INTO videos (title, description, video_url, thumbnail_url, category, is_featured, sort_order) VALUES
  ('Brand Story Reel', 'Cinematic brand story for Luxe Beauty launch campaign.', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', 'https://images.pexels.com/photos/3062541/pexels-photo-3062541.jpeg?auto=compress&cs=tinysrgb&w=800', 'reel', true, 1),
  ('Coffee Shop Vibes', 'Aesthetic reel showcasing the Cafe Noir experience.', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', 'https://images.pexels.com/photos/1749303/pexels-photo-1749303.jpeg?auto=compress&cs=tinysrgb&w=800', 'reel', false, 2),
  ('Fitness Motivation Edit', 'High-energy edit for the FitLife app TikTok campaign.', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', 'https://images.pexels.com/photos/4498606/pexels-photo-4498606.jpeg?auto=compress&cs=tinysrgb&w=800', 'tiktok', false, 3),
  ('Travel Montage', 'Wanderlust-inducing travel montage for destination marketing.', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', 'https://images.pexels.com/photos/2356045/pexels-photo-2356045.jpeg?auto=compress&cs=tinysrgb&w=800', 'youtube', true, 4),
  ('Product Showcase', 'Clean product showcase video for Pet Paradise rebrand.', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', 'https://images.pexels.com/photos/6001773/pexels-photo-6001773.jpeg?auto=compress&cs=tinysrgb&w=800', 'youtube', false, 5),
  ('Festival Highlights', 'Fast-paced highlights reel from Neon Nights Festival.', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=800', 'reel', true, 6);

INSERT INTO testimonials (client_name, client_avatar_url, quote, sort_order)
VALUES
  ('Sarah Mitchell', 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200', 'Absolutely transformed our social media presence. The engagement numbers speak for themselves!', 1),
  ('James Rodriguez', 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200', 'Creative, strategic, and always on trend. Our brand has never looked better online.', 2),
  ('Emily Chen', 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200', 'The viral campaign exceeded all our expectations. ROI was incredible.', 3),
  ('David Park', 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=200', 'Professional, creative, and delivers results consistently. Highly recommend!', 4);
