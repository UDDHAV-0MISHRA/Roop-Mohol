-- V12 Seed Initial Data for ROOPMOHOL

-- 1. Default Admin User (Password: Admin@Password123)
-- BCrypt: $2a$10$Xptye9fF49F7XpA1Ue3hZ.K1PjPsp9/kL1vK6F2z07W9j80Ece28u
INSERT INTO admin_users (username, email, password_hash, full_name, role, is_active)
VALUES (
    'admin@roopmohol.com',
    'admin@roopmohol.com',
    '$2a$10$7R37yYj0b080gE11a5k6c.y089tJgXb/6wK1h8UvFp7Yw61K4aP9u',
    'Roopmohol Master Admin',
    'ROLE_ADMIN',
    TRUE
) ON DUPLICATE KEY UPDATE updated_at = CURRENT_TIMESTAMP;

-- 2. Categories
INSERT INTO categories (id, name, slug, description, image_url, parent_id, display_order, is_active) VALUES
(1, 'Skincare', 'skincare', 'Nourishing cleansers, serums, moisturizers, and sunscreens formulated for radiant skin.', 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80', NULL, 1, TRUE),
(2, 'Makeup', 'makeup', 'High-pigment luxury lipsticks, foundations, eyeliners, and palettes for flawless looks.', 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80', NULL, 2, TRUE),
(3, 'Haircare', 'haircare', 'Professional shampoos, nourishing hair oils, deep conditioners, and styling treatments.', 'https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&w=800&q=80', NULL, 3, TRUE),
(4, 'Fragrance', 'fragrance', 'Exquisite artisanal perfumes, eau de parfums, and luxury scented body mists.', 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=800&q=80', NULL, 4, TRUE),
(5, 'Bath & Body', 'bath-and-body', 'Decadent body washes, softening scrubs, and hydrating body butters.', 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80', NULL, 5, TRUE),
-- Subcategories
(6, 'Serums & Treatments', 'serums-treatments', 'Targeted active serums with Vitamin C, Niacinamide, Retinol, and Hyaluronic Acid.', 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80', 1, 1, TRUE),
(7, 'Moisturizers', 'moisturizers', 'Hydrating gel creams and rich ceramide moisturizers for all skin types.', 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80', 1, 2, TRUE),
(8, 'Lipsticks & Lip Gloss', 'lipsticks', 'Long-wearing matte liquid lipsticks, satin bullets, and plumping glosses.', 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=800&q=80', 2, 1, TRUE),
(9, 'Foundations & Concealers', 'foundations', 'Skin-like velvet foundations and crease-proof high-coverage concealers.', 'https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?auto=format&fit=crop&w=800&q=80', 2, 2, TRUE)
ON DUPLICATE KEY UPDATE name = VALUES(name);

-- 3. Brands
INSERT INTO brands (id, name, slug, description, logo_url, website, is_active) VALUES
(1, 'MAC Cosmetics', 'mac', 'World renowned authority in professional makeup and trendsetting color artistry.', 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=300&q=80', 'https://www.maccosmetics.com', TRUE),
(2, 'The Ordinary', 'the-ordinary', 'Clinical formulations with integrity, high potency active ingredients and transparent science.', 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=300&q=80', 'https://theordinary.com', TRUE),
(3, 'L''Oréal Paris', 'loreal-paris', 'Pioneering French beauty and personal care technology because you are worth it.', 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=300&q=80', 'https://www.lorealparis.com', TRUE),
(4, 'Huda Beauty', 'huda-beauty', 'Empowering beauty enthusiasts worldwide with unapologetically bold and luxurious formulas.', 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=300&q=80', 'https://hudabeauty.com', TRUE),
(5, 'Lakmé', 'lakme', 'India’s premier color cosmetics brand marrying contemporary global fashion with local heritage.', 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=300&q=80', 'https://www.lakmeindia.com', TRUE),
(6, 'Maybelline New York', 'maybelline', 'Effortless, urban-inspired, on-the-go makeup engineered for dynamic lifestyles.', 'https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?auto=format&fit=crop&w=300&q=80', 'https://www.maybelline.com', TRUE)
ON DUPLICATE KEY UPDATE name = VALUES(name);

-- 4. Products
INSERT INTO products (id, name, slug, sku, brand_id, category_id, short_desc, description, price, original_price, discount_percentage, stock_quantity, is_featured, is_trending, is_new_arrival, is_best_seller, is_active) VALUES
(1, 'Retro Matte Velvet Lipstick', 'retro-matte-velvet-lipstick', 'MAC-LIP-001', 1, 8, 'Iconic long-wearing matte lipstick with intense color payoff and zero shine finish.', 'Indulge your lips in the ultimate luxury with MAC Retro Matte Lipstick. Featuring a velvety formula that delivers saturated, long-wearing color for up to 12 hours. Non-feathering, rich pigments glide smoothly across lips to create a commanding, runway-ready pout. Infused with subtle conditioning agents to maintain comfortable wear throughout the day.', 1850.00, 2150.00, 14, 45, TRUE, TRUE, FALSE, TRUE, TRUE),

(2, 'Niacinamide 10% + Zinc 1% Clarifying Serum', 'niacinamide-10-zinc-1-clarifying-serum', 'ORD-SER-002', 2, 6, 'High-strength vitamin and mineral blemish formula to balance sebum and refine pores.', 'The Ordinary Niacinamide 10% + Zinc 1% is a water-based serum that boosts skin brightness, improves skin smoothness, and reinforces the skin barrier over time. Formulated with a high concentration of Niacinamide (Vitamin B3) paired with Zinc salt of pyrrolidone carboxylic acid to visibly balance sebum activity and minimize the appearance of enlarged pores.', 750.00, 850.00, 12, 80, TRUE, FALSE, FALSE, TRUE, TRUE),

(3, 'Luminous Silk Hydrating Foundation', 'luminous-silk-hydrating-foundation', 'LOR-FND-003', 3, 9, 'Weightless medium-to-full coverage foundation with 24-hour hydration and natural radiant glow.', 'Achieve a naturally luminous, lit-from-within complexion with L''Oréal Paris Luminous Silk Foundation. Micro-fil technology allows micronized pigments to lay flat on the skin surface, seamless and cake-free. Formulated with Hyaluronic Acid and Glycerin, this breathable foundation hydrates while blurring fine lines and imperfections for an airbrushed finish.', 1299.00, 1599.00, 19, 35, FALSE, TRUE, FALSE, FALSE, TRUE),

(4, 'Rose Gold Illuminating Glow Elixir', 'rose-gold-illuminating-glow-elixir', 'HUD-ELX-004', 4, 2, 'Multi-use liquid highlighter drops enriched with light-reflecting pearls and rosehip seed oil.', 'Drench your skin in molten rose gold radiance. Huda Beauty Rose Gold Illuminating Elixir transforms dull skin into an ethereal, dewy masterpiece. Wear alone for an all-over glass skin glow, mix into foundation, or tap onto the high points of cheekbones, collarbones, and cupid’s bow for an unforgettable festive radiance.', 2450.00, 2800.00, 13, 20, TRUE, TRUE, TRUE, FALSE, TRUE),

(5, 'Absolute Matte Melt Liquid Lip Color', 'absolute-matte-melt-liquid-lip-color', 'LAK-LIP-005', 5, 8, 'Transfer-proof, ultra-lightweight liquid lipstick infused with rosehip oil.', 'Lakmé Absolute Matte Melt is engineered for the modern beauty maven. Feather-light consistency dries down to a transfer-proof suede matte that won''t crack or smudge. Highly pigmented shades flatter South Asian skin tones effortlessly while Rosehip Seed Oil ensures lips stay supple and moisturized.', 499.00, 650.00, 23, 60, FALSE, FALSE, FALSE, TRUE, TRUE),

(6, 'SuperStay 24H Full Coverage Concealer', 'superstay-24h-full-coverage-concealer', 'MAY-CON-006', 6, 9, 'Waterproof, sweat-resistant concealer delivering seamless dark circle and blemish coverage.', 'Conceal and transform instantly with Maybelline SuperStay 24H Concealer. This wipe-proof, crease-resistant formula effortlessly camouflages under-eye circles, hyperpigmentation, and redness. Features an ergonomic paddle applicator for precision dotting and flawless blending.', 620.00, 799.00, 22, 50, FALSE, TRUE, FALSE, FALSE, TRUE),

(7, 'Natural Moisturizing Factors + HA Cream', 'natural-moisturizing-factors-ha-cream', 'ORD-MST-007', 2, 7, 'Non-greasy skin barrier cream packed with amino acids and dermal lipids.', 'A non-greasy moisturizer that supplements skin with compounds found naturally in healthy skin: multiple amino acids, fatty acids, triglycerides, urea, ceramides, phospholipids, and hyaluronic acid. Provides immediate non-comedogenic hydration and barrier repair for all skin types.', 980.00, 1200.00, 18, 40, TRUE, FALSE, TRUE, FALSE, TRUE),

(8, 'Royal Oud & Amber Couture Eau De Parfum', 'royal-oud-amber-couture-eau-de-parfum', 'HUD-PRF-008', 4, 4, 'Opulent oriental fragrance combining smoky Cambodian oud, golden amber, and damask rose.', 'An intoxicating, regal olfactory journey. Royal Oud & Amber captures the mystique of royal palaces with warm notes of saffron, velvety damask rose petals, rich golden amber, and smoky Cambodian oud. Designed for long-lasting sillage that leaves a captivating and memorable impression.', 4500.00, 5200.00, 13, 15, TRUE, FALSE, TRUE, FALSE, TRUE)
ON DUPLICATE KEY UPDATE name = VALUES(name);

-- 5. Product Images
INSERT INTO product_images (product_id, image_url, display_order, is_primary) VALUES
-- Product 1 (MAC Lipstick)
(1, 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=800&q=80', 0, TRUE),
(1, 'https://images.unsplash.com/photo-1627384113743-6bd5a479fffd?auto=format&fit=crop&w=800&q=80', 1, FALSE),
(1, 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=800&q=80', 2, FALSE),

-- Product 2 (The Ordinary Serum)
(2, 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80', 0, TRUE),
(2, 'https://images.unsplash.com/photo-1608248597359-5f7be33c94a9?auto=format&fit=crop&w=800&q=80', 1, FALSE),

-- Product 3 (L'Oreal Foundation)
(3, 'https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?auto=format&fit=crop&w=800&q=80', 0, TRUE),
(3, 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80', 1, FALSE),

-- Product 4 (Huda Elixir)
(4, 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&q=80', 0, TRUE),
(4, 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=800&q=80', 1, FALSE),

-- Product 5 (Lakme Liquid Lip)
(5, 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80', 0, TRUE),
(5, 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=800&q=80', 1, FALSE),

-- Product 6 (Maybelline Concealer)
(6, 'https://images.unsplash.com/photo-1599305090598-fe179d501227?auto=format&fit=crop&w=800&q=80', 0, TRUE),

-- Product 7 (Ordinary Moisturizer)
(7, 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80', 0, TRUE),

-- Product 8 (Royal Oud Perfume)
(8, 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=800&q=80', 0, TRUE),
(8, 'https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&w=800&q=80', 1, FALSE);

-- 6. Product Variants
INSERT INTO product_variants (product_id, variant_name, variant_value, price, stock_quantity, sku, is_active) VALUES
(1, 'Shade', 'Ruby Woo (Vivid Blue-Red)', 1850.00, 20, 'MAC-LIP-001-RW', TRUE),
(1, 'Shade', 'Velvet Teddy (Deep Tone Beige)', 1850.00, 15, 'MAC-LIP-001-VT', TRUE),
(1, 'Shade', 'Chili (Warm Brick Red)', 1850.00, 10, 'MAC-LIP-001-CH', TRUE),

(2, 'Size', '30 ml Bottle', 750.00, 50, 'ORD-SER-002-30', TRUE),
(2, 'Size', '60 ml Value Size', 1350.00, 30, 'ORD-SER-002-60', TRUE),

(3, 'Shade', 'Warm Sand 140', 1299.00, 15, 'LOR-FND-003-140', TRUE),
(3, 'Shade', 'Golden Beige 220', 1299.00, 20, 'LOR-FND-003-220', TRUE),

(5, 'Shade', 'Vintage Rose', 499.00, 30, 'LAK-LIP-005-VR', TRUE),
(5, 'Shade', 'Crimson Touch', 499.00, 30, 'LAK-LIP-005-CT', TRUE),

(8, 'Size', '50 ml Eau De Parfum', 4500.00, 10, 'HUD-PRF-008-50', TRUE),
(8, 'Size', '100 ml Luxury Bottle', 7800.00, 5, 'HUD-PRF-008-100', TRUE);

-- 7. Product Features (Benefits, Ingredients, How to Use)
INSERT INTO product_features (product_id, feature_type, feature_value, display_order) VALUES
-- Product 1
(1, 'BENEFIT', 'Up to 12 hours of fade-proof, rich velvet matte color saturation.', 1),
(1, 'BENEFIT', 'Non-feathering, lightweight formula does not bleed or settle into lines.', 2),
(1, 'INGREDIENT', 'Dimethicone, Isoeicosane, Kaolin, Candelilla Wax, Tocopherol (Vitamin E), Silica.', 1),
(1, 'HOW_TO_USE', 'Exfoliate lips lightly. Apply directly from bullet or use a lip brush for sharp precision along the lip contour.', 1),

-- Product 2
(2, 'BENEFIT', 'Clinically reduces appearance of skin blemishes, congestion, and visible redness.', 1),
(2, 'BENEFIT', 'Regulates sebum production while supporting natural skin barrier integrity.', 2),
(2, 'INGREDIENT', 'Aqua (Water), Niacinamide, Pentylene Glycol, Zinc PCA, Dimethyl Isosorbide, Tamarindus Indica Seed Gum, Phenoxyethanol.', 1),
(2, 'HOW_TO_USE', 'Apply a few drops to the entire face morning and evening before heavier face creams. Avoid using simultaneously with pure Vitamin C.', 1),

-- Product 4
(4, 'BENEFIT', 'Ultra-concentrated luminous pearls create a radiant, mirror-like highlight.', 1),
(4, 'BENEFIT', 'Infused with hydrating Rosehip Seed Oil and Vitamin E for plump, supple skin.', 2),
(4, 'HOW_TO_USE', 'Dispense 1-2 drops onto the back of your hand. Tap gently on cheekbones, brow bone, and collarbones with fingertips or a damp sponge.', 1),

-- Product 8
(8, 'BENEFIT', 'High concentration perfume oil delivering an opulent 16+ hour scent projection.', 1),
(8, 'BENEFIT', 'Authentic sustainably sourced Cambodian agarwood (oud) and Damask rose essence.', 2),
(8, 'HOW_TO_USE', 'Spritz onto pulse points: neck, wrists, inner elbows, and behind ears. Do not rub wrists together after spraying.', 1);

-- 8. Collections
INSERT INTO collections (id, name, slug, description, banner_image_url, display_order, is_active) VALUES
(1, 'Royal Bridal Glam', 'royal-bridal-glam', 'Regal, high-definition makeup essentials crafted for grand weddings, festivities, and memorable ceremonies.', 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=1200&q=80', 1, TRUE),
(2, 'Everyday Clean Beauty', 'everyday-clean-beauty', 'Minimalist, skin-loving formulations designed to enhance your natural glow with zero fuss.', 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1200&q=80', 2, TRUE),
(3, 'Festive Glow Edit', 'festive-glow-edit', 'Dazzling highlighters, shimmering lip velvets, and luxury perfumes to make every celebration unforgettable.', 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=80', 3, TRUE)
ON DUPLICATE KEY UPDATE name = VALUES(name);

-- 9. Collection Products
INSERT INTO collection_products (collection_id, product_id, display_order) VALUES
(1, 1, 1),
(1, 3, 2),
(1, 4, 3),
(1, 8, 4),
(2, 2, 1),
(2, 7, 2),
(2, 6, 3),
(3, 4, 1),
(3, 1, 2),
(3, 5, 3),
(3, 8, 4)
ON DUPLICATE KEY UPDATE display_order = VALUES(display_order);

-- 10. Homepage Banners
INSERT INTO homepage_banners (id, title, subtitle, desktop_image_url, mobile_image_url, button_text, button_link, display_order, is_active) VALUES
(1, 'Timeless Luxury & Regal Radiance', 'Discover our handcrafted couture cosmetics tailored for modern royalty.', 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1600&q=85', 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80', 'EXPLORE COLLECTION', '/collections/royal-bridal-glam', 1, TRUE),
(2, 'Pure Botanical Science', 'Transform your skin with dermatologist-approved active clinical formulations.', 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1600&q=85', 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80', 'SHOP SKINCARE', '/categories/skincare', 2, TRUE),
(3, 'The Iconic Velvet Matte Edit', 'Up to 25% OFF on cult-favorite lip colors and radiant highlighters.', 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=1600&q=85', 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=800&q=80', 'SHOP NOW', '/products', 3, TRUE)
ON DUPLICATE KEY UPDATE title = VALUES(title);

-- 11. Initial Product Enquiries (for testing Admin Enquiry management)
INSERT INTO product_enquiries (customer_name, phone, email, message, product_id, status, admin_notes) VALUES
('Ananya Sen', '+91 98301 23456', 'ananya.sen@example.com', 'Hi, I would like to know if the Ruby Woo shade is in stock for bulk order for a bridal party?', 1, 'NEW', NULL),
('Rohan Mehta', '+91 98210 98765', 'rohan.mehta@example.com', 'Hello, do you deliver in Mumbai within 2 business days? Want to purchase Royal Oud perfume.', 8, 'CONTACTED', 'Customer called back on WhatsApp. Provided courier timeline.'),
('Pooja Roy', '+91 97480 11223', 'pooja.roy@example.com', 'Can I combine Niacinamide serum with the Natural Moisturizing cream in my routine?', 2, 'CLOSED', 'Shared skincare guidance via email.')
ON DUPLICATE KEY UPDATE customer_name = VALUES(customer_name);
