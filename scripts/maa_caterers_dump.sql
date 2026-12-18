-- Maa Caterers & Wedding Planner PostgreSQL Dump (Bilingual EN/HI)
BEGIN;

CREATE TABLE IF NOT EXISTS menu_categories (
  id SERIAL PRIMARY KEY,
  name_en TEXT NOT NULL,
  name_hi TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS menu_items (
  id SERIAL PRIMARY KEY,
  category_id INTEGER NOT NULL REFERENCES menu_categories(id) ON DELETE CASCADE,
  name_en TEXT NOT NULL,
  name_hi TEXT NOT NULL,
  description TEXT,
  enabled BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS bookings (
  id SERIAL PRIMARY KEY,
  ref_number TEXT NOT NULL UNIQUE,
  customer_name TEXT NOT NULL,
  mobile TEXT NOT NULL,
  whatsapp TEXT,
  email TEXT,
  function_type TEXT NOT NULL,
  event_name TEXT,
  event_time TEXT,
  catering_type TEXT,
  food_preferences JSONB DEFAULT '[]'::jsonb,
  booking_date TEXT,
  event_date TEXT NOT NULL,
  venue_type TEXT,
  venue_type_other TEXT,
  venue_name TEXT,
  venue_address TEXT,
  pincode TEXT,
  city TEXT,
  guest_count INTEGER NOT NULL,
  budget_range TEXT,
  selected_menu JSONB DEFAULT '{}'::jsonb,
  events JSONB DEFAULT '[]'::jsonb,
  additional_services JSONB DEFAULT '[]'::jsonb,
  additional_services_other TEXT,
  decoration_requirements TEXT,
  live_counter_requirements TEXT,
  special_requirements TEXT,
  additional_notes TEXT,
  preferred_contact_time TEXT,
  status TEXT NOT NULL DEFAULT 'pending',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS gallery (
  id SERIAL PRIMARY KEY,
  image_url TEXT NOT NULL,
  alt_text TEXT,
  category TEXT NOT NULL DEFAULT 'general',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS testimonials (
  id SERIAL PRIMARY KEY,
  customer_name TEXT NOT NULL,
  customer_city TEXT,
  review TEXT NOT NULL,
  review_hi TEXT,
  rating INTEGER NOT NULL DEFAULT 5,
  event_type TEXT NOT NULL,
  approved BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

TRUNCATE TABLE menu_items, menu_categories, gallery, testimonials RESTART IDENTITY CASCADE;
INSERT INTO menu_categories (id, name_en, name_hi, sort_order) VALUES (1, 'Grand Breakfast & Welcome Snacks', 'शाही नाश्ता', 1);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (1, 'Indori Poha-Jalebi', 'इन्दौरी पोहा-जलेबी', 'Traditional Indian Breakfast • पारंपरिक भारतीय नाश्ता', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (1, 'Hot Bhajiya-Jalebi', 'गरमा-गरम भजिया-जलेबी', 'Traditional Indian Breakfast • पारंपरिक भारतीय नाश्ता', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (1, 'Crispy Bhaji Vada-Jalebi', 'खस्ता भाजी वड़ा-जलेबी', 'Traditional Indian Breakfast • पारंपरिक भारतीय नाश्ता', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (1, 'Spicy Aloo Banda', 'मसालेदार आलू बंडा', 'Traditional Indian Breakfast • पारंपरिक भारतीय नाश्ता', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (1, 'Punjabi Samosa', 'पंजाबी समोसा', 'Traditional Indian Breakfast • पारंपरिक भारतीय नाश्ता', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (1, 'Dal Kachori', 'दाल कचौड़ी', 'Traditional Indian Breakfast • पारंपरिक भारतीय नाश्ता', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (1, 'Pyaaz Kachori', 'प्याज कचौड़ी', 'Traditional Indian Breakfast • पारंपरिक भारतीय नाश्ता', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (1, 'Khaman Dhokla', 'खमन ढोकला', 'Traditional Indian Breakfast • पारंपरिक भारतीय नाश्ता', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (1, 'Nylon Dhokla', 'नायलॉन ढोकला', 'Traditional Indian Breakfast • पारंपरिक भारतीय नाश्ता', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (1, 'Khandvi', 'खांडवी', 'Traditional Indian Breakfast • पारंपरिक भारतीय नाश्ता', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (1, 'Sabudana Vada', 'साबूदाना वड़ा', 'Traditional Indian Breakfast • पारंपरिक भारतीय नाश्ता', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (1, 'Gujarati Fafda-Jalebi', 'गुजराती फाफड़ा-जलेबी', 'Traditional Indian Breakfast • पारंपरिक भारतीय नाश्ता', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (1, 'Steamed Idli', 'स्टीम इडली', 'South Indian Delicacies • दक्षिण भारतीय ज़ायका', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (1, 'Kanchipuram Idli', 'कांचीपुरम इडली', 'South Indian Delicacies • दक्षिण भारतीय ज़ायका', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (1, 'Fried Idli', 'फ्राइड इडली', 'South Indian Delicacies • दक्षिण भारतीय ज़ायका', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (1, 'Medu Vada', 'मेदु वड़ा', 'South Indian Delicacies • दक्षिण भारतीय ज़ायका', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (1, 'Sambar Vada', 'सांभर वड़ा', 'South Indian Delicacies • दक्षिण भारतीय ज़ायका', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (1, 'Oats Idli', 'ओट्स इडली', 'South Indian Delicacies • दक्षिण भारतीय ज़ायका', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (1, 'Masala Vada', 'मसाला वड़ा', 'South Indian Delicacies • दक्षिण भारतीय ज़ायका', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (1, 'Mysore Bonda', 'मैसूर बोंडा', 'South Indian Delicacies • दक्षिण भारतीय ज़ायका', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (1, 'Ghee Roast Idli', 'घी रोस्ट इडली', 'South Indian Delicacies • दक्षिण भारतीय ज़ायका', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (1, 'Fried Green Chilli with Salt', 'तली हरी मिर्च-नमक', 'Special Chutneys & Accompaniments • विशेष चटनी व संगत', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (1, 'Fresh Coriander Green Chutney', 'धनिए की हरी चटनी', 'Special Chutneys & Accompaniments • विशेष चटनी व संगत', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (1, 'Sweet Tamarind Chutney', 'मीठी इमली की चटनी', 'Special Chutneys & Accompaniments • विशेष चटनी व संगत', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (1, 'Fresh Tomato Chutney', 'फ्रेश टमाटर चटनी', 'Special Chutneys & Accompaniments • विशेष चटनी व संगत', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (1, 'Spicy Garlic Chutney', 'तीखी लहसुन चटनी', 'Special Chutneys & Accompaniments • विशेष चटनी व संगत', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (1, 'Shredded Radish Lachha', 'मूली का लच्छा', 'Special Chutneys & Accompaniments • विशेष चटनी व संगत', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (1, 'Coconut Chutney', 'नारियल चटनी', 'Special Chutneys & Accompaniments • विशेष चटनी व संगत', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (1, 'Onion-Tomato Thokku Chutney', 'प्याज-टमाटर की थोक्कू चटनी', 'Special Chutneys & Accompaniments • विशेष चटनी व संगत', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (1, 'Mixed Pickle', 'मिक्स अचार', 'Special Chutneys & Accompaniments • विशेष चटनी व संगत', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (1, 'Sweet & Tangy Mango Launji', 'आम की लौंजी', 'Special Chutneys & Accompaniments • विशेष चटनी व संगत', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (1, 'Mint Chutney', 'पुदीना चटनी', 'Special Chutneys & Accompaniments • विशेष चटनी व संगत', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (1, 'Guava Chutney', 'अमरूद की चटनी', 'Special Chutneys & Accompaniments • विशेष चटनी व संगत', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (1, 'Raw Mango Chutney', 'आम की चटनी', 'Special Chutneys & Accompaniments • विशेष चटनी व संगत', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (1, 'Kadak Banarasi Chai', 'कड़क बनारस चाय', 'Hot & Cold Beverages • गरम व ठंडे पेय पदार्थ', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (1, 'Kulhad Masala Chai', 'कुल्हड़ मसाला चाय', 'Hot & Cold Beverages • गरम व ठंडे पेय पदार्थ', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (1, 'Cardamom Tea (Elaichi Chai)', 'इलायची चाय', 'Hot & Cold Beverages • गरम व ठंडे पेय पदार्थ', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (1, 'Frothy Hot Coffee', 'झाग वाली कॉफ़ी', 'Hot & Cold Beverages • गरम व ठंडे पेय पदार्थ', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (1, 'South Indian Filter Coffee', 'फिल्टर कॉफ़ी', 'Hot & Cold Beverages • गरम व ठंडे पेय पदार्थ', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (1, 'Traditional Raw Mango Aam Panna', 'पारंपरिक कैरी का आम पन्ना', 'Hot & Cold Beverages • गरम व ठंडे पेय पदार्थ', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (1, 'Jaljeera', 'जलजीरा', 'Hot & Cold Beverages • गरम व ठंडे पेय पदार्थ', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (1, 'Spiced Buttermilk (Chaach)', 'छाछ (मट्ठा)', 'Hot & Cold Beverages • गरम व ठंडे पेय पदार्थ', TRUE);
INSERT INTO menu_categories (id, name_en, name_hi, sort_order) VALUES (2, 'Exquisite Appetizers & Soups', 'स्टार्टर और सूप काउंटर', 2);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (2, 'Creamy Tomato Soup', 'मखमली टमाटर सूप', 'Hot Soups • गर्मा-गर्म सूप (Soups)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (2, 'Creamy Sweet Corn Soup', 'क्रीमी मकई का सूप (स्वीट कॉर्न)', 'Hot Soups • गर्मा-गर्म सूप (Soups)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (2, 'Hot & Sour Veg Soup', 'हॉट एंड सॉर वेज सूप', 'Hot Soups • गर्मा-गर्म सूप (Soups)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (2, 'Lemon Coriander Soup', 'लेमन कोरिएंडर सूप', 'Hot Soups • गर्मा-गर्म सूप (Soups)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (2, 'Veg Manchow Soup (with Crispy Noodles)', 'वेज मंचाओ सूप (क्रिस्पी नूडल्स के साथ)', 'Hot Soups • गर्मा-गर्म सूप (Soups)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (2, 'Roasted Almond Soup', 'बादाम का सूप', 'Hot Soups • गर्मा-गर्म सूप (Soups)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (2, 'Veg Clear Soup', 'वेज क्लियर सूप', 'Hot Soups • गर्मा-गर्म सूप (Soups)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (2, 'Royal Hara Bhara Kebab', 'शाही हरा-भरा कबाब', 'Tandoor & Kebab Station • तंदूर व कबाब स्टेशन', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (2, 'Veg Seekh Kebab', 'वेज सीक कबाब', 'Tandoor & Kebab Station • तंदूर व कबाब स्टेशन', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (2, 'Tandoori Achari Paneer Tikka', 'तंदूरी अचारी पनीर टिक्का', 'Tandoor & Kebab Station • तंदूर व कबाब स्टेशन', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (2, 'Malai Paneer Tikka', 'मलाई पनीर टिक्का', 'Tandoor & Kebab Station • तंदूर व कबाब स्टेशन', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (2, 'Pudina Paneer Tikka', 'पुदीना पनीर टिक्का', 'Tandoor & Kebab Station • तंदूर व कबाब स्टेशन', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (2, 'Tandoori Mushroom Tikka', 'तंदूरी मशरूम टिक्का', 'Tandoor & Kebab Station • तंदूर व कबाब स्टेशन', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (2, 'Tandoori Achari Aloo', 'तंदूरी अचारी आलू', 'Tandoor & Kebab Station • तंदूर व कबाब स्टेशन', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (2, 'Crispy Corn Kebab', 'कॉर्न क्रिस्पी कबाब', 'Tandoor & Kebab Station • तंदूर व कबाब स्टेशन', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (2, 'Soya Malai Chaap', 'सोया मलाई चाप', 'Tandoor & Kebab Station • तंदूर व कबाब स्टेशन', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (2, 'Tandoori Soya Achari Chaap', 'तंदूरी सोया अचारी चाप', 'Tandoor & Kebab Station • तंदूर व कबाब स्टेशन', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (2, 'Juicy Angoori Chhena', 'रसीला अंगूरी छेना', 'Special Halwai Starters • विशेष हलवाई स्टार्टर', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (2, 'Royal Angoori Petha', 'शाही अंगूरी पेठा', 'Special Halwai Starters • विशेष हलवाई स्टार्टर', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (2, 'Paneer Bread Roll', 'पनीर ब्रेड रोल', 'Special Halwai Starters • विशेष हलवाई स्टार्टर', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (2, 'Veg Cutlet', 'वेज कटलेट', 'Special Halwai Starters • विशेष हलवाई स्टार्टर', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (2, 'Crispy Corn Kernels', 'कॉर्न कर्नल्स', 'Special Halwai Starters • विशेष हलवाई स्टार्टर', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (2, 'Crispy Baby Corn', 'क्रिस्पी बेबी कॉर्न', 'Special Halwai Starters • विशेष हलवाई स्टार्टर', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (2, 'Paneer 65', 'पनीर 65', 'Crispy Delights (with Fries Counter) • क्रिस्पी डिलाइट्स (मशहूर फ्राइज़ काउंटर के साथ)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (2, 'Veg Crispy', 'वेज क्रिस्पी', 'Crispy Delights (with Fries Counter) • क्रिस्पी डिलाइट्स (मशहूर फ्राइज़ काउंटर के साथ)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (2, 'Crispy Potato Bites', 'क्रिस्पी पोटैटो बाइट्स', 'Crispy Delights (with Fries Counter) • क्रिस्पी डिलाइट्स (मशहूर फ्राइज़ काउंटर के साथ)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (2, 'Potato Cheese Shots', 'पोटैटो चीज़ शॉट्स', 'Crispy Delights (with Fries Counter) • क्रिस्पी डिलाइट्स (मशहूर फ्राइज़ काउंटर के साथ)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (2, 'Paneer Fingers', 'पनीर फिंगर्स', 'Crispy Delights (with Fries Counter) • क्रिस्पी डिलाइट्स (मशहूर फ्राइज़ काउंटर के साथ)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (2, 'French Fries Counter (Peri-Peri & Salted)', 'फ्रेंच फ्राइज़ काउंटर (पेरी-पेरी और साल्टेड मसाले के साथ)', 'Crispy Delights (with Fries Counter) • क्रिस्पी डिलाइट्स (मशहूर फ्राइज़ काउंटर के साथ)', TRUE);
INSERT INTO menu_categories (id, name_en, name_hi, sort_order) VALUES (3, 'VIP Royal & Healthy Corner', 'वीआईपी रॉयल और हेल्थ सेक्शन', 3);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (3, 'Premium Mixed Dry Fruit Counter', 'प्रीमियम मिक्स ड्राई फ्रूट काउंटर', 'Royal Dry Fruit & Mithai Bar • रॉयल ड्राई फ्रूट व मिष्ठान बार', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (3, 'Imported Chocolates Bar', 'इम्पोर्टेड चॉकलेट्स बार', 'Royal Dry Fruit & Mithai Bar • रॉयल ड्राई फ्रूट व मिष्ठान बार', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (3, 'Royal Saffron Dry Fruit Laddu', 'शाही केसरिया ड्राई फ्रूट लड्डू', 'Royal Dry Fruit & Mithai Bar • रॉयल ड्राई फ्रूट व मिष्ठान बार', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (3, 'Gold & Silver Leaf Special Sweets', 'सोने और चांदी के वर्क वाली विशेष मिठाइयाँ', 'Royal Dry Fruit & Mithai Bar • रॉयल ड्राई फ्रूट व मिष्ठान बार', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (3, 'Kashmiri Saffron Kahwa', 'कश्मीरी केसरिया कहवा', 'VIP Royal Welcome Drinks • वीआईपी शाही पेय (वेलकम ड्रिंक्स)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (3, 'Royal Saffron Milk Shots', 'शाही जाफरानी (सफरान) मिल्क शॉट्स', 'VIP Royal Welcome Drinks • वीआईपी शाही पेय (वेलकम ड्रिंक्स)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (3, 'Diet Green Salad', 'डाइट ग्रीन सलाद', 'Modern Health & Diet Station • मॉडर्न हेल्थ एवं डाइट स्टेशन (हल्का व पौष्टिक आहार)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (3, 'Sprouts Salad', 'अंकुरित अनाज (स्प्राउट्स) सलाद', 'Modern Health & Diet Station • मॉडर्न हेल्थ एवं डाइट स्टेशन (हल्का व पौष्टिक आहार)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (3, 'Modern Millet Dishes (Bajra/Jowar)', 'मिलेट्स (बाजरा/ज्वार) के आधुनिक व्यंजन', 'Modern Health & Diet Station • मॉडर्न हेल्थ एवं डाइट स्टेशन (हल्का व पौष्टिक आहार)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (3, 'Quinoa Salad', 'किनोआ सलाद', 'Modern Health & Diet Station • मॉडर्न हेल्थ एवं डाइट स्टेशन (हल्का व पौष्टिक आहार)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (3, 'Fresh Cut Fruit Boat (Fruit Bowl)', 'ताजे कटे फलों की फ्रूट बोट (फ्रूट बाउल)', 'Modern Health & Diet Station • मॉडर्न हेल्थ एवं डाइट स्टेशन (हल्का व पौष्टिक आहार)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (3, 'Vegan & Gluten-Free Special Options', 'वीगन और ग्लूटेन-मुक्त विशेष भोजन विकल्प', 'Modern Health & Diet Station • मॉडर्न हेल्थ एवं डाइट स्टेशन (हल्का व पौष्टिक आहार)', TRUE);
INSERT INTO menu_categories (id, name_en, name_hi, sort_order) VALUES (4, 'Grand Main Course', 'मुख्य भोजन', 4);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Tawa Roti', 'तवा रोटी', 'Assorted Royal Breads & Parathas • शाही रोटी व पराठा (Assorted Breads)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Tandoori Roti', 'तंदूरी रोटी', 'Assorted Royal Breads & Parathas • शाही रोटी व पराठा (Assorted Breads)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Butter Tandoori Roti', 'बटर तंदूरी रोटी', 'Assorted Royal Breads & Parathas • शाही रोटी व पराठा (Assorted Breads)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Rumali Roti', 'रुमाली रोटी', 'Assorted Royal Breads & Parathas • शाही रोटी व पराठा (Assorted Breads)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Plain Naan', 'प्लेन नान', 'Assorted Royal Breads & Parathas • शाही रोटी व पराठा (Assorted Breads)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Butter Naan', 'बटर नान', 'Assorted Royal Breads & Parathas • शाही रोटी व पराठा (Assorted Breads)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Garlic Naan', 'गार्लिक नान', 'Assorted Royal Breads & Parathas • शाही रोटी व पराठा (Assorted Breads)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Missi Roti', 'मिस्सी रोटी', 'Assorted Royal Breads & Parathas • शाही रोटी व पराठा (Assorted Breads)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Khasta Kachori', 'खस्ता कचौड़ी', 'Assorted Royal Breads & Parathas • शाही रोटी व पराठा (Assorted Breads)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Hot Puri', 'गरमा-गरम पूड़ी', 'Assorted Royal Breads & Parathas • शाही रोटी व पराठा (Assorted Breads)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Bedmi Puri', 'बेड़मी पूड़ी', 'Assorted Royal Breads & Parathas • शाही रोटी व पराठा (Assorted Breads)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Bhature', 'भटूरे', 'Assorted Royal Breads & Parathas • शाही रोटी व पराठा (Assorted Breads)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Lachha Paratha', 'लच्छा पराठा', 'Assorted Royal Breads & Parathas • शाही रोटी व पराठा (Assorted Breads)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Pudina Paratha', 'पुदीना पराठा', 'Assorted Royal Breads & Parathas • शाही रोटी व पराठा (Assorted Breads)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Khamiri Roti', 'खमीरी रोटी', 'Assorted Royal Breads & Parathas • शाही रोटी व पराठा (Assorted Breads)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Amritsari Chur Chur Naan', 'अमृतसरी चुरचूर नान', 'Assorted Royal Breads & Parathas • शाही रोटी व पराठा (Assorted Breads)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Kashmiri Kulcha', 'कश्मीरी कुल्चा', 'Assorted Royal Breads & Parathas • शाही रोटी व पराठा (Assorted Breads)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Shahi Paneer', 'शाही पनीर', 'Paneer Specials • पनीर की राजसी बहार (Paneer Special)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Kadhai Paneer', 'कढ़ाई पनीर', 'Paneer Specials • पनीर की राजसी बहार (Paneer Special)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Butter Paneer Masala', 'बटर पनीर मसाला', 'Paneer Specials • पनीर की राजसी बहार (Paneer Special)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Matar Paneer', 'मटर पनीर', 'Paneer Specials • पनीर की राजसी बहार (Paneer Special)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Paneer Do Pyaza', 'पनीर दो प्याज़ा', 'Paneer Specials • पनीर की राजसी बहार (Paneer Special)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Paneer Pasanda', 'पनीर पसंदा', 'Paneer Specials • पनीर की राजसी बहार (Paneer Special)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Palak Paneer', 'पालक पनीर', 'Paneer Specials • पनीर की राजसी बहार (Paneer Special)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Paneer Bhurji', 'पनीर भुर्जी', 'Paneer Specials • पनीर की राजसी बहार (Paneer Special)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Paneer Lababdar', 'पनीर लबाबदार', 'Paneer Specials • पनीर की राजसी बहार (Paneer Special)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Kaju Paneer Masala', 'काजू पनीर मसाला', 'Paneer Specials • पनीर की राजसी बहार (Paneer Special)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Paneer Hyderabadi', 'पनीर हैदराबादी', 'Paneer Specials • पनीर की राजसी बहार (Paneer Special)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Paneer Tikka Masala', 'पनीर टिक्का मसाला', 'Paneer Specials • पनीर की राजसी बहार (Paneer Special)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Paneer Makhmali', 'पनीर मखमली', 'Paneer Specials • पनीर की राजसी बहार (Paneer Special)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Paneer Pasanda Nawabi Gravy', 'पनीर पसंदा नवाबी ग्रेवी', 'Paneer Specials • पनीर की राजसी बहार (Paneer Special)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Royal Mix Veg', 'शाही मिक्स वेज', 'Seasonal & Dry Vegetables • हरी व सूखी मौसमी सब्जियां (Seasonal & Dry Veggies)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Aloo Gobhi (Halwai Style)', 'आलू गोभी (हलवाई स्टाइल)', 'Seasonal & Dry Vegetables • हरी व सूखी मौसमी सब्जियां (Seasonal & Dry Veggies)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Aloo Shimla Mirch', 'आलू शिमला मिर्च', 'Seasonal & Dry Vegetables • हरी व सूखी मौसमी सब्जियां (Seasonal & Dry Veggies)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Aloo Parwal', 'आलू परवल', 'Seasonal & Dry Vegetables • हरी व सूखी मौसमी सब्जियां (Seasonal & Dry Veggies)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Banarasi Dum Aloo', 'बनारसी आलू दम', 'Seasonal & Dry Vegetables • हरी व सूखी मौसमी सब्जियां (Seasonal & Dry Veggies)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Kashmiri Dum Aloo', 'कश्मीरी आलू दम', 'Seasonal & Dry Vegetables • हरी व सूखी मौसमी सब्जियां (Seasonal & Dry Veggies)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Aloo Baingan Bharta', 'आलू बैंगन भरता', 'Seasonal & Dry Vegetables • हरी व सूखी मौसमी सब्जियां (Seasonal & Dry Veggies)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Bhindi Masala', 'भिंडी मसाला', 'Seasonal & Dry Vegetables • हरी व सूखी मौसमी सब्जियां (Seasonal & Dry Veggies)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Bhindi Do Pyaza', 'भिंडी दो प्याज़ा', 'Seasonal & Dry Vegetables • हरी व सूखी मौसमी सब्जियां (Seasonal & Dry Veggies)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Sev Tamatar (Malwi Style)', 'सेवरी टमाटर (मालवी स्टाइल)', 'Seasonal & Dry Vegetables • हरी व सूखी मौसमी सब्जियां (Seasonal & Dry Veggies)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Palak Sweet Corn', 'पालक स्वीट कॉर्न', 'Seasonal & Dry Vegetables • हरी व सूखी मौसमी सब्जियां (Seasonal & Dry Veggies)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Matar Makhana Curry', 'मटर मखाना करी', 'Seasonal & Dry Vegetables • हरी व सूखी मौसमी सब्जियां (Seasonal & Dry Veggies)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Chana Masala', 'चना मसाला', 'Seasonal & Dry Vegetables • हरी व सूखी मौसमी सब्जियां (Seasonal & Dry Veggies)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Amritsari Rajma Masala', 'अमृतसरी राजमा मसाला', 'Seasonal & Dry Vegetables • हरी व सूखी मौसमी सब्जियां (Seasonal & Dry Veggies)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Pindi Chhole', 'पिंडी छोले', 'Seasonal & Dry Vegetables • हरी व सूखी मौसमी सब्जियां (Seasonal & Dry Veggies)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Tawa Sabzi', 'तवा सब्जी', 'Seasonal & Dry Vegetables • हरी व सूखी मौसमी सब्जियां (Seasonal & Dry Veggies)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Mushroom Masala', 'मशरूम मसाला', 'Seasonal & Dry Vegetables • हरी व सूखी मौसमी सब्जियां (Seasonal & Dry Veggies)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Traditional Jaipuri Gatta Masala', 'पारंपरिक जयपुरी गट्टा मसाला', 'Seasonal & Dry Vegetables • हरी व सूखी मौसमी सब्जियां (Seasonal & Dry Veggies)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Halwai Style Sweet & Sour Pumpkin', 'हलवाई स्टाइल कद्दू की खट्टी-मीठी सब्जी', 'Seasonal & Dry Vegetables • हरी व सूखी मौसमी सब्जियां (Seasonal & Dry Veggies)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Crispy Sindhi Aloo Tuk', 'क्रिस्पी सिंधी आलू टुक', 'Seasonal & Dry Vegetables • हरी व सूखी मौसमी सब्जियां (Seasonal & Dry Veggies)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Royal Malai Kofta', 'शाही मलाई कोफ्ता', 'Royal Kofta & Kadhi • राजसी कोफ्ता और कढ़ी (Kofta & Curry)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Veg Kofta', 'वेज कोफ्ता', 'Royal Kofta & Kadhi • राजसी कोफ्ता और कढ़ी (Kofta & Curry)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Kashmiri Lauki Kofta', 'कश्मीरी लौकी कोफ्ता', 'Royal Kofta & Kadhi • राजसी कोफ्ता और कढ़ी (Kofta & Curry)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Paneer Kofta', 'पनीर कोफ्ता', 'Royal Kofta & Kadhi • राजसी कोफ्ता और कढ़ी (Kofta & Curry)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Traditional Boondi Kadhi', 'पारंपरिक बूंदी कढ़ी', 'Royal Kofta & Kadhi • राजसी कोफ्ता और कढ़ी (Kofta & Curry)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Pakodi Kadhi', 'पकौड़ी कढ़ी', 'Royal Kofta & Kadhi • राजसी कोफ्ता और कढ़ी (Kofta & Curry)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Crispy Bhindi Kadhi', 'क्रिस्पी भिंडी कढ़ी', 'Royal Kofta & Kadhi • राजसी कोफ्ता और कढ़ी (Kofta & Curry)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Tomato Kadhi', 'टमाटर कढ़ी', 'Royal Kofta & Kadhi • राजसी कोफ्ता और कढ़ी (Kofta & Curry)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Gujarati Kadhi', 'गुजराती कढ़ी', 'Royal Kofta & Kadhi • राजसी कोफ्ता और कढ़ी (Kofta & Curry)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Rajasthani Kadhi', 'राजस्थानी कढ़ी', 'Royal Kofta & Kadhi • राजसी कोफ्ता और कढ़ी (Kofta & Curry)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Dal Fry (Desi Ghee)', 'दाल फ्राई (देशी घी)', 'Royal Lentils (Dal) • दाल वैभव (Lentils)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Dal Tadka (Garlic, Cumin & Asafoetida)', 'दाल तड़का (लहसुनी व जीरा हींग)', 'Royal Lentils (Dal) • दाल वैभव (Lentils)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Royal Dal Makhani', 'शाही दाल मखनी', 'Royal Lentils (Dal) • दाल वैभव (Lentils)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Dal Panchratna', 'दाल पंचरत्न', 'Royal Lentils (Dal) • दाल वैभव (Lentils)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Dal Sultani', 'दाल सुल्तानी', 'Royal Lentils (Dal) • दाल वैभव (Lentils)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Rajasthani Panchmel Dal', 'राजस्थानी पंचमेल दाल', 'Royal Lentils (Dal) • दाल वैभव (Lentils)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Dal Palaki', 'दाल पालकी', 'Royal Lentils (Dal) • दाल वैभव (Lentils)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Royal Jeera Rice', 'शाही जीरा राइस', 'Rice & Pulao Selection • चावल व पुलाव (Rice Selection)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Matar Pulao', 'मटर पुलाव', 'Rice & Pulao Selection • चावल व पुलाव (Rice Selection)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Veg Dum Biryani', 'वेज दम बिरयानी', 'Rice & Pulao Selection • चावल व पुलाव (Rice Selection)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Saffron Kashmiri Pulao', 'केसरिया कश्मीरी पुलाव', 'Rice & Pulao Selection • चावल व पुलाव (Rice Selection)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Carrot-Peas Rice', 'गाजर-मटर राइस', 'Rice & Pulao Selection • चावल व पुलाव (Rice Selection)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Steamed Basmati Rice', 'सादा बासमती राइस', 'Rice & Pulao Selection • चावल व पुलाव (Rice Selection)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Veg Pulao', 'वेज पुलाव', 'Rice & Pulao Selection • चावल व पुलाव (Rice Selection)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Navratan Pulao', 'नवरतन पुलाव', 'Rice & Pulao Selection • चावल व पुलाव (Rice Selection)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Jeera Matar Pulao', 'जीरा मटर पुलाव', 'Rice & Pulao Selection • चावल व पुलाव (Rice Selection)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Boondi Raita', 'रायता: बूंदी रायता', 'Curd, Raita & Salad Station • दही, रायता और सलाद स्टेशन', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Pakodi Raita', 'पकौड़ी रायता', 'Curd, Raita & Salad Station • दही, रायता और सलाद स्टेशन', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Veg Mix Raita', 'वेज मिक्स रायता', 'Curd, Raita & Salad Station • दही, रायता और सलाद स्टेशन', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Pineapple Raita', 'पाइनएप्पल रायता', 'Curd, Raita & Salad Station • दही, रायता और सलाद स्टेशन', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Fruit Raita', 'फ्रूट रायता', 'Curd, Raita & Salad Station • दही, रायता और सलाद स्टेशन', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Royal Dahi Vada', 'शाही दही बड़ा', 'Curd, Raita & Salad Station • दही, रायता और सलाद स्टेशन', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Aloo Raita', 'आलू रायता', 'Curd, Raita & Salad Station • दही, रायता और सलाद स्टेशन', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Mint Raita', 'पुदीना रायता', 'Curd, Raita & Salad Station • दही, रायता और सलाद स्टेशन', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Creamy Russian Salad', 'सलाद: क्रीमी रशियन सलाद', 'Curd, Raita & Salad Station • दही, रायता और सलाद स्टेशन', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Green Salad', 'ग्रीन सलाद', 'Curd, Raita & Salad Station • दही, रायता और सलाद स्टेशन', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Onion Rings (Lachha Pyaaz)', 'लच्छा प्याज', 'Curd, Raita & Salad Station • दही, रायता और सलाद स्टेशन', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Pickled Vinegar Onion', 'सिरका प्याज', 'Curd, Raita & Salad Station • दही, रायता और सलाद स्टेशन', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Sweet Corn Salad', 'स्वीट कॉर्न सलाद', 'Curd, Raita & Salad Station • दही, रायता और सलाद स्टेशन', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Pasta Salad', 'पास्ता सलाद', 'Curd, Raita & Salad Station • दही, रायता और सलाद स्टेशन', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Macaroni Salad', 'मैकरोनी सलाद', 'Curd, Raita & Salad Station • दही, रायता और सलाद स्टेशन', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Vinegar Potato Salad', 'सिरका आलू', 'Curd, Raita & Salad Station • दही, रायता और सलाद स्टेशन', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Lijjat Papad (Roasted & Fried)', 'लीज़त पापड़ (सिका व तला)', 'Papad & Chutney Bar • पापड़ व चटनी बार', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Masala Papad', 'मसाला पापड़', 'Papad & Chutney Bar • पापड़ व चटनी बार', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Khichiya Papad', 'खिंचिया पापड़', 'Papad & Chutney Bar • पापड़ व चटनी बार', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Sabudana Papad', 'साबूदाना पापड़', 'Papad & Chutney Bar • पापड़ व चटनी बार', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Mango Chutney', 'मैंगो चटनी', 'Papad & Chutney Bar • पापड़ व चटनी बार', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Mint-Garlic Chutney', 'पुदीना-लहसुन चटनी', 'Papad & Chutney Bar • पापड़ व चटनी बार', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Dates-Tamarind Chutney', 'खजूर-इमली चटनी', 'Papad & Chutney Bar • पापड़ व चटनी बार', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (4, 'Tomato-Dates Chutney', 'टमाटर खजूर चटनी', 'Papad & Chutney Bar • पापड़ व चटनी बार', TRUE);
INSERT INTO menu_categories (id, name_en, name_hi, sort_order) VALUES (5, 'Global Luxury Stations', 'इंटरनेशनल प्रीमियम लाइव काउंटर', 5);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (5, 'Crispy Nachos (with Cheese & Salsa)', 'करारे नाचोस (चीज़ और साल्सा सॉस के साथ)', 'Mexican Live Counter • मेक्सिकन लाइव स्टेशन (Mexican Counter)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (5, 'Mexican Tacos', 'मेक्सिकन टकोस', 'Mexican Live Counter • मेक्सिकन लाइव स्टेशन (Mexican Counter)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (5, 'Veg Burritos', 'वेज बरीटोस', 'Mexican Live Counter • मेक्सिकन लाइव स्टेशन (Mexican Counter)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (5, 'Live Salsa Bar (Assorted Mexican Dips)', 'लाइव साल्सा बार (विभिन्न प्रकार की मेक्सिकन चटनियां)', 'Mexican Live Counter • मेक्सिकन लाइव स्टेशन (Mexican Counter)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (5, 'Traditional Hummus Dip', 'पारंपरिक हमस डिप', 'Lebanese Live Counter • लेबनानी स्टेशन (Lebanese Counter)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (5, 'Crispy Falafel Balls', 'क्रिस्पी फलाफेल बॉल्स', 'Lebanese Live Counter • लेबनानी स्टेशन (Lebanese Counter)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (5, 'Pita Bread', 'पीता ब्रेड', 'Lebanese Live Counter • लेबनानी स्टेशन (Lebanese Counter)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (5, 'Live Veg Shawarma Rolls', 'लाइव वेज शावरमा रोल्स', 'Lebanese Live Counter • लेबनानी स्टेशन (Lebanese Counter)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (5, 'Thai Green/Red Curry with Jasmine Rice', 'सुगंधित जैस्मीन राइस के साथ थाई ग्रीन/रेड करी', 'Thai & Japanese Live Counter • थाई व जापानीज काउंटर (Thai & Japanese Live Counter)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (5, 'Thai Noodles', 'थाई नूडल्स', 'Thai & Japanese Live Counter • थाई व जापानीज काउंटर (Thai & Japanese Live Counter)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (5, 'Luxury Veg Sushi', 'लग्जरी वेज सुशी (शाकाहारी सुशी)', 'Thai & Japanese Live Counter • थाई व जापानीज काउंटर (Thai & Japanese Live Counter)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (5, 'Crispy Veg Tempura', 'क्रिस्पी वेज टेम्पुरा', 'Thai & Japanese Live Counter • थाई व जापानीज काउंटर (Thai & Japanese Live Counter)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (5, 'Hot Veg Ramen Cup', 'गरमा-गरम वेज रामेन कप', 'Thai & Japanese Live Counter • थाई व जापानीज काउंटर (Thai & Japanese Live Counter)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (5, 'Assorted Premium Cheese Platter', 'विभिन्न प्रकार के प्रीमियम चीज़ प्लेटर', 'Gourmet Cheese Station • चीज़ और गॉरमेल्ट काउंटर (Gourmet Cheese Station)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (5, 'Garlic Herb Bread', 'गार्लिक हर्ब ब्रेड', 'Gourmet Cheese Station • चीज़ और गॉरमेल्ट काउंटर (Gourmet Cheese Station)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (5, 'Gourmet Crackers', 'क्रैकर्स', 'Gourmet Cheese Station • चीज़ और गॉरमेल्ट काउंटर (Gourmet Cheese Station)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (5, 'Olives Station', 'ऑलिव (जैतून) स्टेशन', 'Gourmet Cheese Station • चीज़ और गॉरमेल्ट काउंटर (Gourmet Cheese Station)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (5, 'Exotic Dips', 'एग्जॉटिक डिप्स', 'Gourmet Cheese Station • चीज़ और गॉरमेल्ट काउंटर (Gourmet Cheese Station)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (5, 'Live Bruschetta Counter', 'लाइव ब्रुशेटा काउंटर', 'Gourmet Cheese Station • चीज़ और गॉरमेल्ट काउंटर (Gourmet Cheese Station)', TRUE);
INSERT INTO menu_categories (id, name_en, name_hi, sort_order) VALUES (6, 'Interactive Crowd Attractions', 'सिग्नेचर लाइव एक्सपीरियंस काउंटर', 6);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (6, 'Flaming Sizzling Brownie with Hot Chocolate Sauce', 'फ्लेमिंग ब्राउनी: आँखों के सामने जलती हुई गर्म चॉकलेट सॉस के साथ सिज़लिंग ब्राउनी', NULL, TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (6, 'Kulhad Pizza (Live Baked Clay-Pot Cheese Pizza)', 'कुल्हड़ पिज्जा: मिट्टी के कुल्हड़ में लाइव बेक किया हुआ भरपूर चीज़ वाला पिज़्ज़ा', NULL, TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (6, 'Charcoal Grilled Crispy Sandwich', 'चारकोल सैंडविच: कोयले की सिगड़ी पर सिका हुआ क्रिस्पी ग्रिल्ड सैंडविच', NULL, TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (6, 'Nitrogen Smoke Biscuit Shots', 'धुआँ बिस्कुट (स्मोक बिस्कुट शॉट्स): नाइट्रोजन गैस के साथ मुँह से धुआँ निकालने वाला क्रिस्पी बिस्कुट', NULL, TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (6, 'Live Mumbai-Style Butter Tawa Pulao', 'लाइव तवा पुलाव: बड़े तवे पर मक्खन के साथ बनता मुंबई स्टाइल तवा पुलाव', NULL, TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (6, 'Live Rumali Roti Kebab Wrap Counter', 'रुमाली रैप काउंटर: लाइव रुमाली रोटी के अंदर कबाब और चटनियों का रोल', NULL, TRUE);
INSERT INTO menu_categories (id, name_en, name_hi, sort_order) VALUES (7, 'Desi Street Food Counter', 'भारतीय चौपाटी और लाइव चाट', 7);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (7, 'Crispy Suji & Atta Golgappa (Mint Pudina Water)', 'करारे सूजी व आटे के गोलगप्पे जिसमें 5 प्रकार का लाइव पानी: पुदीना दम', 'Golgappa Station (Pani Puri) • गोलगप्पा स्टेशन (पानी पुरी)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (7, 'Hing Tadka Pani Puri Water', 'हींग तड़का', 'Golgappa Station (Pani Puri) • गोलगप्पा स्टेशन (पानी पुरी)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (7, 'Sweet & Tangy Tamarind Pani Puri Water', 'खट्टा-मीठा इमली', 'Golgappa Station (Pani Puri) • गोलगप्पा स्टेशन (पानी पुरी)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (7, 'Spicy Garlic Pani Puri Water', 'तीखा लहसुन', 'Golgappa Station (Pani Puri) • गोलगप्पा स्टेशन (पानी पुरी)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (7, 'Special Hajam-Hajam Digestive Water', 'और स्पेशल हजम-हजम पानी', 'Golgappa Station (Pani Puri) • गोलगप्पा स्टेशन (पानी पुरी)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (7, 'Crispy Aloo Tikki Chaat', 'कुरकुरी आलू टिक्की चाट', 'Famous Live Chaat Bhandar • मशहूर लाइव चाट भंडार', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (7, 'Samosa Chaat', 'समोसा चाट', 'Famous Live Chaat Bhandar • मशहूर लाइव चाट भंडार', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (7, 'Kachori Chaat', 'कचौड़ी चाट', 'Famous Live Chaat Bhandar • मशहूर लाइव चाट भंडार', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (7, 'Khasta Papdi Chaat', 'खस्ता पापड़ी चाट', 'Famous Live Chaat Bhandar • मशहूर लाइव चाट भंडार', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (7, 'Bombay Bhel Puri', 'बॉम्बे भेल पुरी', 'Famous Live Chaat Bhandar • मशहूर लाइव चाट भंडार', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (7, 'Sev Puri', 'सेव पुरी', 'Famous Live Chaat Bhandar • मशहूर लाइव चाट भंडार', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (7, 'Dahi Puri', 'दही पुरी', 'Famous Live Chaat Bhandar • मशहूर लाइव चाट भंडार', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (7, 'Delhi Famous Raj Kachori', 'दिल्ली की मशहूर राज कचौड़ी', 'Famous Live Chaat Bhandar • मशहूर लाइव चाट भंडार', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (7, 'Fruit Chaat', 'फ्रूट चाट', 'Famous Live Chaat Bhandar • मशहूर लाइव चाट भंडार', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (7, 'Matar Chaat', 'मटर चाट', 'Famous Live Chaat Bhandar • मशहूर लाइव चाट भंडार', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (7, 'Katori Chaat', 'कटोरी चाट', 'Famous Live Chaat Bhandar • मशहूर लाइव चाट भंडार', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (7, 'Ram Laddu (Delhi Style)', 'राम लड्डू (दिल्ली स्टाइल)', 'Famous Live Chaat Bhandar • मशहूर लाइव चाट भंडार', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (7, 'Moong Dal Palak Chilla', 'चीला: मूंग दाल पालक चीला', 'Live Chilla & Dosa Plaza • लाइव चीला और डोसा प्लाजा', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (7, 'Besan-Onion Chilla', 'बेसन-प्याज चीला', 'Live Chilla & Dosa Plaza • लाइव चीला और डोसा प्लाजा', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (7, 'Suji Vegetable Chilla', 'सूजी वेजिटेबल चीला', 'Live Chilla & Dosa Plaza • लाइव चीला और डोसा प्लाजा', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (7, 'Paper Dosa', 'डोसा व उत्तपम: पेपर डोसा', 'Live Chilla & Dosa Plaza • लाइव चीला और डोसा प्लाजा', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (7, 'Plain Dosa', 'सादा डोसा', 'Live Chilla & Dosa Plaza • लाइव चीला और डोसा प्लाजा', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (7, 'Masala Dosa', 'मसाला डोसा', 'Live Chilla & Dosa Plaza • लाइव चीला और डोसा प्लाजा', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (7, 'Rava Dosa', 'रवा डोसा', 'Live Chilla & Dosa Plaza • लाइव चीला और डोसा प्लाजा', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (7, 'Rava Masala Dosa', 'रवा मसाला डोसा', 'Live Chilla & Dosa Plaza • लाइव चीला और डोसा प्लाजा', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (7, 'Cheese Dosa', 'चीज़ डोसा', 'Live Chilla & Dosa Plaza • लाइव चीला और डोसा प्लाजा', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (7, 'Paneer Dosa', 'पनीर डोसा', 'Live Chilla & Dosa Plaza • लाइव चीला और डोसा प्लाजा', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (7, 'Veg Mysore Masala Dosa', 'वेज मैसूर मसाला डोसा', 'Live Chilla & Dosa Plaza • लाइव चीला और डोसा प्लाजा', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (7, 'Schezwan Dosa', 'शेजवान डोसा', 'Live Chilla & Dosa Plaza • लाइव चीला और डोसा प्लाजा', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (7, 'Mix Veg Uttapam', 'मिक्स वेज उत्तपम', 'Live Chilla & Dosa Plaza • लाइव चीला और डोसा प्लाजा', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (7, 'Onion-Tomato Uttapam', 'प्याज-टमाटर उत्तपम', 'Live Chilla & Dosa Plaza • लाइव चीला और डोसा प्लाजा', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (7, 'Amul Butter Pav Bhaji', 'अमूल बटर पाव भाजी', 'Pav Bhaji, Dabeli & Amritsari Dhaba • पाव भाजी, दाबेली व लाइव अमृतसर ढाबा', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (7, 'Cheese Pav Bhaji', 'चीज़ पाव भाजी', 'Pav Bhaji, Dabeli & Amritsari Dhaba • पाव भाजी, दाबेली व लाइव अमृतसर ढाबा', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (7, 'Kutchi Dabeli', 'कच्छी दाबेली', 'Pav Bhaji, Dabeli & Amritsari Dhaba • पाव भाजी, दाबेली व लाइव अमृतसर ढाबा', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (7, 'Mumbai Famous Vada Pav', 'मुंबई का मशहूर वड़ा पाव', 'Pav Bhaji, Dabeli & Amritsari Dhaba • पाव भाजी, दाबेली व लाइव अमृतसर ढाबा', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (7, 'Spicy Misal Pav', 'तीखा मिसल पाव', 'Pav Bhaji, Dabeli & Amritsari Dhaba • पाव भाजी, दाबेली व लाइव अमृतसर ढाबा', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (7, 'Dhaba Special: Makki Roti & Sarson Ka Saag', 'ढाबा स्पेशल: मक्के की रोटी (सरसों के साग', 'Pav Bhaji, Dabeli & Amritsari Dhaba • पाव भाजी, दाबेली व लाइव अमृतसर ढाबा', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (7, 'White Butter & Jaggery Accompaniment', 'सफेद मक्खन और गुड़ के साथ)', 'Pav Bhaji, Dabeli & Amritsari Dhaba • पाव भाजी, दाबेली व लाइव अमृतसर ढाबा', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (7, 'Amritsari Kulcha (with Chhole & Tamarind Onion Chutney)', 'अमृतसर कुल्चा (छोले व इमली प्याज चटनी के साथ)', 'Pav Bhaji, Dabeli & Amritsari Dhaba • पाव भाजी, दाबेली व लाइव अमृतसर ढाबा', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (7, 'Stuffed Amritsari Naan', 'भरवां अमृतसरी नान', 'Pav Bhaji, Dabeli & Amritsari Dhaba • पाव भाजी, दाबेली व लाइव अमृतसर ढाबा', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (7, 'Mix Veg Paratha', 'मिक्स वेज पराठा', 'Pav Bhaji, Dabeli & Amritsari Dhaba • पाव भाजी, दाबेली व लाइव अमृतसर ढाबा', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (7, 'Aloo Paratha', 'आलू पराठा', 'Pav Bhaji, Dabeli & Amritsari Dhaba • पाव भाजी, दाबेली व लाइव अमृतसर ढाबा', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (7, 'Paneer Paratha', 'पनीर पराठा', 'Pav Bhaji, Dabeli & Amritsari Dhaba • पाव भाजी, दाबेली व लाइव अमृतसर ढाबा', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (7, 'Cheese Paratha', 'चीज़ पराठा', 'Pav Bhaji, Dabeli & Amritsari Dhaba • पाव भाजी, दाबेली व लाइव अमृतसर ढाबा', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (7, 'Pindi Chhole Gravy', 'पिंडी छोले ग्रेवी', 'Pav Bhaji, Dabeli & Amritsari Dhaba • पाव भाजी, दाबेली व लाइव अमृतसर ढाबा', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (7, 'Lazeez Tawa Sabzi', 'लजीज तवा सब्जी', 'Pav Bhaji, Dabeli & Amritsari Dhaba • पाव भाजी, दाबेली व लाइव अमृतसर ढाबा', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (7, 'Bihari Traditional Litti Chokha (with Pure Ghee)', 'बिहार की सादगी: कोयले पर सिका पारंपरिक लिट्टी चोखा (शुद्ध घी के साथ)', 'Regional Indian Specialties • भारत के विभिन्न प्रांतों का प्रसिद्ध स्वाद', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (7, 'Kolkata Veg & Paneer Malai Kathi Roll', 'कोलकाता की गलियों से: वेज काठी रोल व पनीर मलाई काठी रोल', 'Regional Indian Specialties • भारत के विभिन्न प्रांतों का प्रसिद्ध स्वाद', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (7, 'Bengali Spicy Jhalmuri', 'बंगाल का चटोरापन: तीखी व चटपटी झालमुरी', 'Regional Indian Specialties • भारत के विभिन्न प्रांतों का प्रसिद्ध स्वाद', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (7, 'Rajasthani Bikaneri Kachori (with Kadhi & Chutney)', 'राजस्थान का वैभव: बीकानेरी कचौरी (कढ़ी व चटनी के साथ)', 'Regional Indian Specialties • भारत के विभिन्न प्रांतों का प्रसिद्ध स्वाद', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (7, 'Jammu Special Lakhanpur Ke Bhalle (with Radish)', 'जम्मू-कश्मीर का स्वाद: सीधा लखनपुर से प्रसिद्ध ''लखनपुर के भल्ले'' (मूली लच्छा के साथ)', 'Regional Indian Specialties • भारत के विभिन्न प्रांतों का प्रसिद्ध स्वाद', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (7, 'Chennai Special Idli Sambar & Podi Mini Idli', 'चेन्नई एक्सप्रेस लव: गरमा-गरम इडली सांभर व पोडु मिनी इडली', 'Regional Indian Specialties • भारत के विभिन्न प्रांतों का प्रसिद्ध स्वाद', TRUE);
INSERT INTO menu_categories (id, name_en, name_hi, sort_order) VALUES (8, 'Indo-Chinese Corner', 'इंडो-चाइनीज कॉर्नर', 8);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (8, 'Veg Steamed Momos', 'वेज स्टीम मोमोज', 'Live Momos Station (with Assorted Sauces) • लाइव मोमोज स्टेशन (विभिन्न सॉस के साथ)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (8, 'Paneer Steamed Momos', 'पनीर स्टीम मोमोज', 'Live Momos Station (with Assorted Sauces) • लाइव मोमोज स्टेशन (विभिन्न सॉस के साथ)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (8, 'Veg Fried Momos', 'वेज फ्राइड मोमोज', 'Live Momos Station (with Assorted Sauces) • लाइव मोमोज स्टेशन (विभिन्न सॉस के साथ)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (8, 'Paneer Fried Momos', 'पनीर फ्राइड मोमोज', 'Live Momos Station (with Assorted Sauces) • लाइव मोमोज स्टेशन (विभिन्न सॉस के साथ)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (8, 'Crispy Kurkure Momos', 'क्रिस्पी कुरकुरे मोमोज', 'Live Momos Station (with Assorted Sauces) • लाइव मोमोज स्टेशन (विभिन्न सॉस के साथ)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (8, 'Tandoori Paneer Momos (with Schezwan Chutney)', 'तंदूरी पनीर मोमोज (तीखी शेजवान चटनी', 'Live Momos Station (with Assorted Sauces) • लाइव मोमोज स्टेशन (विभिन्न सॉस के साथ)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (8, 'Chilli Garlic & Mayo Dip', 'चिली गार्लिक सॉस और मेयोनेज़ के साथ)', 'Live Momos Station (with Assorted Sauces) • लाइव मोमोज स्टेशन (विभिन्न सॉस के साथ)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (8, 'Veg Hakka Noodles', 'वेज हक्का नूडल्स', 'Noodles, Fried Rice & Manchurian • नूडल्स, फ्राइड राइस व मंचूरियन', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (8, 'Spicy Schezwan Noodles', 'तीखे शेजवान नूडल्स', 'Noodles, Fried Rice & Manchurian • नूडल्स, फ्राइड राइस व मंचूरियन', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (8, 'Manchurian Noodles', 'मंचूरियन नूडल्स', 'Noodles, Fried Rice & Manchurian • नूडल्स, फ्राइड राइस व मंचूरियन', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (8, 'Chilli Garlic Noodles', 'चिली गार्लिक नूडल्स', 'Noodles, Fried Rice & Manchurian • नूडल्स, फ्राइड राइस व मंचूरियन', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (8, 'Veg Fried Rice', 'वेज फ्राइड राइस', 'Noodles, Fried Rice & Manchurian • नूडल्स, फ्राइड राइस व मंचूरियन', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (8, 'Schezwan Fried Rice', 'शेजवान फ्राइड राइस', 'Noodles, Fried Rice & Manchurian • नूडल्स, फ्राइड राइस व मंचूरियन', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (8, 'Crunchy Dry Manchurian', 'क्रंची ड्राई मंचूरियन', 'Noodles, Fried Rice & Manchurian • नूडल्स, फ्राइड राइस व मंचूरियन', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (8, 'Veg Gravy Manchurian', 'वेज ग्रेवी मंचूरियन', 'Noodles, Fried Rice & Manchurian • नूडल्स, फ्राइड राइस व मंचूरियन', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (8, 'Chilli Paneer', 'चिली पनीर', 'Noodles, Fried Rice & Manchurian • नूडल्स, फ्राइड राइस व मंचूरियन', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (8, 'Chilli Gobhi', 'चिली गोभी', 'Noodles, Fried Rice & Manchurian • नूडल्स, फ्राइड राइस व मंचूरियन', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (8, 'Crispy Veg Spring Roll', 'क्रिस्पी वेज स्प्रिंग रोल', 'Noodles, Fried Rice & Manchurian • नूडल्स, फ्राइड राइस व मंचूरियन', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (8, 'Honey Chilli Potato', 'हनी चिली पोटैटो', 'Noodles, Fried Rice & Manchurian • नूडल्स, फ्राइड राइस व मंचूरियन', TRUE);
INSERT INTO menu_categories (id, name_en, name_hi, sort_order) VALUES (9, 'High-End Cafe Experience', 'प्रीमियम बेवरेज लाउंज', 9);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (9, 'Cold Brew Coffee', 'कोल्ड ब्रू कॉफी', 'Live Coffee Bar • लाइव कॉफी बार (Live Coffee Bar)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (9, 'Hazelnut Cappuccino', 'हेज़लनट कैपुचिनो', 'Live Coffee Bar • लाइव कॉफी बार (Live Coffee Bar)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (9, 'Espresso', 'एक्सप्रेसो', 'Live Coffee Bar • लाइव कॉफी बार (Live Coffee Bar)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (9, 'Cafe Latte (with Latte Art)', 'कैफ़े लाते (सुंदर आर्ट डिज़ाइन्स के साथ)', 'Live Coffee Bar • लाइव कॉफी बार (Live Coffee Bar)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (9, 'Rich Oreo Shake', 'रिच ओरियो शेक', 'Live Shakes & Bubble Tea Counter • लाइव शेक्स और बबल टी काउंटर', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (9, 'Crunchy KitKat Shake', 'क्रंची किटकैट शेक', 'Live Shakes & Bubble Tea Counter • लाइव शेक्स और बबल टी काउंटर', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (9, 'Trendy Bubble Tea Counter (Assorted Flavors)', 'ट्रेंडी बबल टी काउंटर (विभिन्न फ्लेवर्स में)', 'Live Shakes & Bubble Tea Counter • लाइव शेक्स और बबल टी काउंटर', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (9, 'Live Sugarcane Juice Machine (Mint & Lemon)', 'गन्ने के रस की लाइव मशीन (पुदीना और नींबू के साथ)', 'Fresh Live Juice Machine Counter • फ्रेश लाइव मशीन काउंटर', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (9, 'Fresh Sweet Lime (Mosambi) Juice', 'लाइव फ्रूट जूस बार (मौसंबी', 'Fresh Live Juice Machine Counter • फ्रेश लाइव मशीन काउंटर', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (9, 'Fresh Pomegranate Juice', 'अनार', 'Fresh Live Juice Machine Counter • फ्रेश लाइव मशीन काउंटर', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (9, 'Fresh Pineapple Juice', 'पाइनएप्पल', 'Fresh Live Juice Machine Counter • फ्रेश लाइव मशीन काउंटर', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (9, 'Fresh Watermelon Juice', 'तरबूज', 'Fresh Live Juice Machine Counter • फ्रेश लाइव मशीन काउंटर', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (9, 'Fresh Mango Shake', 'मैंगो शेक', 'Fresh Live Juice Machine Counter • फ्रेश लाइव मशीन काउंटर', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (9, 'Fresh Strawberry Shake', 'स्ट्रॉबेरी शेक', 'Fresh Live Juice Machine Counter • फ्रेश लाइव मशीन काउंटर', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (9, 'Fresh Fruit Punch', 'फ्रूट पंच)', 'Fresh Live Juice Machine Counter • फ्रेश लाइव मशीन काउंटर', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (9, 'Blue Lagoon Mocktail', 'मॉकटेल्स: ब्लू लैगून', 'Refreshment & Mocktail Counter • रिफ्रेशमेंट काउंटर', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (9, 'Virgin Sangria', 'वर्जिन संगरिया', 'Refreshment & Mocktail Counter • रिफ्रेशमेंट काउंटर', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (9, 'Italian Cream Soda', 'इटैलियन क्रीम सोडा', 'Refreshment & Mocktail Counter • रिफ्रेशमेंट काउंटर', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (9, 'Virgin Mary', 'वर्जिन मैरी', 'Refreshment & Mocktail Counter • रिफ्रेशमेंट काउंटर', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (9, 'Apple Spritz', 'एप्पल स्प्रिट', 'Refreshment & Mocktail Counter • रिफ्रेशमेंट काउंटर', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (9, 'Passion Fruit Sparkler', 'पैशन फ्रूट स्पार्क्लर', 'Refreshment & Mocktail Counter • रिफ्रेशमेंट काउंटर', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (9, 'Fizzy Cranberry Punch', 'फिज़ी क्रैनबेरी पंच', 'Refreshment & Mocktail Counter • रिफ्रेशमेंट काउंटर', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (9, 'Club Soda Delight', 'क्लब सोडा डिलाइट', 'Refreshment & Mocktail Counter • रिफ्रेशमेंट काउंटर', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (9, 'Rose Lemonade', 'रोज़ लेमोनेड', 'Refreshment & Mocktail Counter • रिफ्रेशमेंट काउंटर', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (9, 'Cherry Cola Mocktail', 'चेरी कोला मॉकटेल', 'Refreshment & Mocktail Counter • रिफ्रेशमेंट काउंटर', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (9, 'Ice Gola: Kala Khatta', 'बर्फ गोला स्टेशन: काला खट्टा', 'Refreshment & Mocktail Counter • रिफ्रेशमेंट काउंटर', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (9, 'Ice Gola: Khus', 'खस', 'Refreshment & Mocktail Counter • रिफ्रेशमेंट काउंटर', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (9, 'Ice Gola: Rose', 'गुलाब', 'Refreshment & Mocktail Counter • रिफ्रेशमेंट काउंटर', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (9, 'Ice Gola: Mango', 'मैंगो', 'Refreshment & Mocktail Counter • रिफ्रेशमेंट काउंटर', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (9, 'Malai Gola with Orange Syrup', 'और ऑरेंज सिरप के साथ मलाई गोला', 'Refreshment & Mocktail Counter • रिफ्रेशमेंट काउंटर', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (9, 'Cold Drink: Coca-Cola', 'कोल्ड ड्रिंक बार: कोका कोला', 'Refreshment & Mocktail Counter • रिफ्रेशमेंट काउंटर', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (9, 'Cold Drink: Sprite', 'स्प्राइट', 'Refreshment & Mocktail Counter • रिफ्रेशमेंट काउंटर', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (9, 'Cold Drink: Thums Up', 'थम्स अप', 'Refreshment & Mocktail Counter • रिफ्रेशमेंट काउंटर', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (9, 'Cold Drink: Fanta', 'फैंटा', 'Refreshment & Mocktail Counter • रिफ्रेशमेंट काउंटर', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (9, 'Mineral Water Bottles', 'मिनरल वॉटर बोतलें', 'Refreshment & Mocktail Counter • रिफ्रेशमेंट काउंटर', TRUE);
INSERT INTO menu_categories (id, name_en, name_hi, sort_order) VALUES (10, 'Advanced Dessert Experience', 'एडवांस डेजर्ट और आइसक्रीम पार्लर', 10);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (10, 'Live Belgian Waffle Sandwich (with Chocolate Syrup)', 'लाइव वाफ़ल स्टेशन: गरमा-गरम बेल्जियम वाफ़ल सैंडविच (चॉकलेट सिरप के साथ)', 'Live Baking Counter (Waffle & Churros) • लाइव बेकिंग काउंटर (Waffle & Churros)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (10, 'Crispy Spanish Churros Station', 'क्रिस्पी स्पैनिश चुर्रोस स्टेशन', 'Live Baking Counter (Waffle & Churros) • लाइव बेकिंग काउंटर (Waffle & Churros)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (10, 'Turkish Ice Cream Live Show', 'टर्किश आइसक्रीम लाइव शो: मेहमानों के साथ मज़ाक और करतब करते हुए सर्व होने वाली प्रसिद्ध टर्किश आइसक्रीम', 'Dessert Theatre • डेजर्ट शो (Dessert Theatre)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (10, 'Liquid Nitrogen Smoke Ice Cream Counter', 'नाइट्रोजन आइसक्रीम काउंटर: लाइव धुएँ वाली अद्भुत आइसक्रीम', 'Dessert Theatre • डेजर्ट शो (Dessert Theatre)', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (10, 'Matka Kulfi', 'मटका कुल्फी', 'Modern Fusion Desserts • आधुनिक फ्यूजन डेजर्ट्स', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (10, 'Kulfi Falooda Counter', 'कुल्फी फालूदा काउंटर', 'Modern Fusion Desserts • आधुनिक फ्यूजन डेजर्ट्स', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (10, 'Mini Cheesecake Jar', 'मिनी चीजकेक जार', 'Modern Fusion Desserts • आधुनिक फ्यूजन डेजर्ट्स', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (10, 'Tiramisu Cup', 'तिरामिसू कप', 'Modern Fusion Desserts • आधुनिक फ्यूजन डेजर्ट्स', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (10, 'Assorted French Macarons', 'रंग-बिरंगे मैकरोन्स', 'Modern Fusion Desserts • आधुनिक फ्यूजन डेजर्ट्स', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (10, 'Mini Pastries', 'मिनी पेस्ट्री', 'Modern Fusion Desserts • आधुनिक फ्यूजन डेजर्ट्स', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (10, 'Choco Lava Cake (with Vanilla Ice Cream)', 'चोको लावा केक (वेनिला आइसक्रीम के साथ)', 'Modern Fusion Desserts • आधुनिक फ्यूजन डेजर्ट्स', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (10, 'Royal Kalakand Ice Cream', 'शाही कलाकंद आइसक्रीम', 'Modern Fusion Desserts • आधुनिक फ्यूजन डेजर्ट्स', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (10, 'Rabri-Brownie Fusion', 'रबड़ी-ब्राउनी फ्यूजन', 'Modern Fusion Desserts • आधुनिक फ्यूजन डेजर्ट्स', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (10, 'Vanilla Chips Ice Cream', 'वेनिला चिप्स', 'Classic Ice Cream Flavors • क्लासिक आइसक्रीम फ्लेवर्स', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (10, 'Strawberry Ice Cream', 'स्ट्रॉबेरी', 'Classic Ice Cream Flavors • क्लासिक आइसक्रीम फ्लेवर्स', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (10, 'Kesar Mohini Ice Cream', 'केसर मोहिनी', 'Classic Ice Cream Flavors • क्लासिक आइसक्रीम फ्लेवर्स', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (10, 'Rich Chocolate Ice Cream', 'रिच चॉकलेट', 'Classic Ice Cream Flavors • क्लासिक आइसक्रीम फ्लेवर्स', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (10, 'Black Currant Ice Cream', 'ब्लैक करंट', 'Classic Ice Cream Flavors • क्लासिक आइसक्रीम फ्लेवर्स', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (10, 'Chocolate Chips Ice Cream', 'चॉकलेट चिप्स', 'Classic Ice Cream Flavors • क्लासिक आइसक्रीम फ्लेवर्स', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (10, 'Royal Rajbhog Ice Cream', 'रॉयल राजभोग', 'Classic Ice Cream Flavors • क्लासिक आइसक्रीम फ्लेवर्स', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (10, 'Tutti-Frutti Ice Cream', 'टूटी-फ्रूटी', 'Classic Ice Cream Flavors • क्लासिक आइसक्रीम फ्लेवर्स', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (10, 'Real Mango Ice Cream', 'असली आम', 'Classic Ice Cream Flavors • क्लासिक आइसक्रीम फ्लेवर्स', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (10, 'Cookies ''N'' Cream Ice Cream', 'कुकीज़ "एन" क्रीम', 'Classic Ice Cream Flavors • क्लासिक आइसक्रीम फ्लेवर्स', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (10, 'Butterscotch Ice Cream', 'बटर स्कॉच', 'Classic Ice Cream Flavors • क्लासिक आइसक्रीम फ्लेवर्स', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (10, 'American Nuts Ice Cream', 'अमेरिकन नट्स', 'Classic Ice Cream Flavors • क्लासिक आइसक्रीम फ्लेवर्स', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (10, 'Mawa Badam Ice Cream', 'मावा बादाम', 'Classic Ice Cream Flavors • क्लासिक आइसक्रीम फ्लेवर्स', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (10, 'Pista Kulfi', 'पिस्ता कुल्फी', 'Classic Ice Cream Flavors • क्लासिक आइसक्रीम फ्लेवर्स', TRUE);
INSERT INTO menu_categories (id, name_en, name_hi, sort_order) VALUES (11, 'Grand Traditional Indian Sweets', 'शाही हलवाई खाना', 11);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (11, 'Mawa Gulab Jamun Roll', 'मावा गुलाब जामुन रोल', 'Hot Live Sweets • गरमा-गरम लाइव मिठाइयाँ', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (11, 'Famous Ghee-Dipped Gulab Jamun Bati', 'प्रसिद्ध गुलाब जामुन बाटी (घी में डूबी)', 'Hot Live Sweets • गरमा-गरम लाइव मिठाइयाँ', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (11, 'Live Rabri-Jalebi Counter', 'लाइव रबड़ी-जलेबी काउंटर', 'Hot Live Sweets • गरमा-गरम लाइव मिठाइयाँ', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (11, 'Live Khoya Jalebi', 'लाइव खोवा जलेबी', 'Hot Live Sweets • गरमा-गरम लाइव मिठाइयाँ', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (11, 'Traditional Imarti', 'पारंपरिक इमरती', 'Hot Live Sweets • गरमा-गरम लाइव मिठाइयाँ', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (11, 'Saffron Malpua (with Rabri)', 'केसरिया मालपुआ (रबड़ी के साथ)', 'Hot Live Sweets • गरमा-गरम लाइव मिठाइयाँ', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (11, 'Desi Ghee Moong Dal Halwa', 'देसी घी का मूँग दाल हलवा', 'Hot Live Sweets • गरमा-गरम लाइव मिठाइयाँ', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (11, 'Jodhpuri Moong Dal Sheera', 'जोधापुरी मूँगदाल शीरा', 'Hot Live Sweets • गरमा-गरम लाइव मिठाइयाँ', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (11, 'Royal Grated Gajar Halwa (Seasonal)', 'कद्दूकस किया हुआ शाही गाजर हलवा (सीजनल)', 'Hot Live Sweets • गरमा-गरम लाइव मिठाइयाँ', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (11, 'Badam Halwa', 'बादाम का हलवा', 'Hot Live Sweets • गरमा-गरम लाइव मिठाइयाँ', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (11, 'Saffron Suji Sheera (Halwa)', 'सूजी का शीरा (केसरिया हलवा)', 'Hot Live Sweets • गरमा-गरम लाइव मिठाइयाँ', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (11, 'Shahi Tukda (Rabri Delight)', 'शाही टुकड़ा (रबड़ी डिलाइट)', 'Hot Live Sweets • गरमा-गरम लाइव मिठाइयाँ', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (11, 'Premium Kaju Katli', 'प्रीमियम काजू कतली', 'Royal Barfi, Katli & Laddu • शाही बर्फी, कतली व लड्डू भंडार', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (11, 'Badam Katli', 'बादाम कतली', 'Royal Barfi, Katli & Laddu • शाही बर्फी, कतली व लड्डू भंडार', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (11, 'Royal Kaju Pista Roll', 'शाही काजू पिस्ता रोल', 'Royal Barfi, Katli & Laddu • शाही बर्फी, कतली व लड्डू भंडार', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (11, 'Pure Khoya Barfi', 'शुद्ध खोया बर्फी', 'Royal Barfi, Katli & Laddu • शाही बर्फी, कतली व लड्डू भंडार', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (11, 'Malai Kalakand', 'मलाई कलाकंद', 'Royal Barfi, Katli & Laddu • शाही बर्फी, कतली व लड्डू भंडार', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (11, 'Coconut Barfi', 'नारियल की बर्फी', 'Royal Barfi, Katli & Laddu • शाही बर्फी, कतली व लड्डू भंडार', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (11, 'Saffron Peda', 'केसरिया पेड़ा', 'Royal Barfi, Katli & Laddu • शाही बर्फी, कतली व लड्डू भंडार', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (11, 'Mathura Peda', 'मथुरा का पेड़ा', 'Royal Barfi, Katli & Laddu • शाही बर्फी, कतली व लड्डू भंडार', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (11, 'Pure Ghee Besan Laddu', 'शुद्ध घी के बेसन के लड्डू', 'Royal Barfi, Katli & Laddu • शाही बर्फी, कतली व लड्डू भंडार', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (11, 'Royal Saffron Motichoor Laddu', 'शाही केसरिया मोतीचूर लड्डू', 'Royal Barfi, Katli & Laddu • शाही बर्फी, कतली व लड्डू भंडार', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (11, 'Pure Ghee Mysore Pak', 'मैसूर पाक (शुद्ध घी)', 'Royal Barfi, Katli & Laddu • शाही बर्फी, कतली व लड्डू भंडार', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (11, 'Kapoor Kand (Special Sweet)', 'कपूरकंद (विशेष स्वीट)', 'Royal Barfi, Katli & Laddu • शाही बर्फी, कतली व लड्डू भंडार', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (11, 'Spongy Chhena Rasgulla', 'स्पंजी छेना रसगुल्ला', 'Traditional Bengali & Creamy Sweets • पारंपरिक बंगाली व मलाईदार मिष्ठान', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (11, 'Baked Rasgulla (Kolkata Special)', 'बेक्ड रसगुल्ला (कोलकाता स्पेशल)', 'Traditional Bengali & Creamy Sweets • पारंपरिक बंगाली व मलाईदार मिष्ठान', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (11, 'Velvety Rasmalai (with Saffron & Pistachio)', 'मखमली रसमलाई (केसर पिस्ता युक्त)', 'Traditional Bengali & Creamy Sweets • पारंपरिक बंगाली व मलाईदार मिष्ठान', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (11, 'Saffron Rasmadhuri', 'केसरिया रसमधुरी', 'Traditional Bengali & Creamy Sweets • पारंपरिक बंगाली व मलाईदार मिष्ठान', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (11, 'Angoori Rasmalai', 'अंगूरी रसमलाई', 'Traditional Bengali & Creamy Sweets • पारंपरिक बंगाली व मलाईदार मिष्ठान', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (11, 'Bengali Sandesh', 'संदेश', 'Traditional Bengali & Creamy Sweets • पारंपरिक बंगाली व मलाईदार मिष्ठान', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (11, 'Saffron Basundi', 'केसरिया बासुंदी', 'Traditional Bengali & Creamy Sweets • पारंपरिक बंगाली व मलाईदार मिष्ठान', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (11, 'Thick Lacchedar Rabri', 'गाढ़ी लच्छेदार रबड़ी', 'Traditional Bengali & Creamy Sweets • पारंपरिक बंगाली व मलाईदार मिष्ठान', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (11, 'Rajasthani Ghevar (Malai & Sugar Syrup)', 'राजस्थानी घेवर (मलाई व चाशनी वाला)', 'Traditional Bengali & Creamy Sweets • पारंपरिक बंगाली व मलाईदार मिष्ठान', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (11, 'Chamcham', 'चमचम', 'Traditional Bengali & Creamy Sweets • पारंपरिक बंगाली व मलाईदार मिष्ठान', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (11, 'Malai Chop', 'मलाई चॉप', 'Traditional Bengali & Creamy Sweets • पारंपरिक बंगाली व मलाईदार मिष्ठान', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (11, 'Sitabhog', 'सीताभोग', 'Traditional Bengali & Creamy Sweets • पारंपरिक बंगाली व मलाईदार मिष्ठान', TRUE);
INSERT INTO menu_categories (id, name_en, name_hi, sort_order) VALUES (12, 'The Grand Finale', 'रॉयल समापन काउंटर', 12);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (12, 'Royal Calcutta Meetha Paan', 'शाही कलकत्ता मीठा पान', 'Banarasi & Calcutta Live Paan Palace • बनारसी व कलकत्ता लाइव पान पैलेस', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (12, 'Traditional Banarasi Sada Paan', 'पारंपरिक बनारसी सादा पान', 'Banarasi & Calcutta Live Paan Palace • बनारसी व कलकत्ता लाइव पान पैलेस', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (12, 'Chocolate Paan', 'बच्चों और युवाओं का पसंदीदा चॉकलेट पान', 'Banarasi & Calcutta Live Paan Palace • बनारसी व कलकत्ता लाइव पान पैलेस', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (12, 'Refreshing Ice Paan', 'रिफ्रेशिंग आइस पान', 'Banarasi & Calcutta Live Paan Palace • बनारसी व कलकत्ता लाइव पान पैलेस', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (12, 'Mawa Gulkand Paan', 'मावा गुलकंद पान', 'Banarasi & Calcutta Live Paan Palace • बनारसी व कलकत्ता लाइव पान पैलेस', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (12, 'Dates (Khajoor) Paan', 'खजूर पान', 'Banarasi & Calcutta Live Paan Palace • बनारसी व कलकत्ता लाइव पान पैलेस', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (12, 'Strawberry Paan', 'स्ट्रॉबेरी पान', 'Banarasi & Calcutta Live Paan Palace • बनारसी व कलकत्ता लाइव पान पैलेस', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (12, 'Cardamom-Fennel Mukhwas Bar', 'इलायची-सौंफ मिक्स मुखवास बार', 'Banarasi & Calcutta Live Paan Palace • बनारसी व कलकत्ता लाइव पान पैलेस', TRUE);
INSERT INTO menu_items (category_id, name_en, name_hi, description, enabled) VALUES (12, 'Royal Silver Dates & Assorted Mouth Fresheners', 'शाही सिल्वर खजूर और विभिन्न प्रकार के माउथ फ्रेशनर्स', 'Banarasi & Calcutta Live Paan Palace • बनारसी व कलकत्ता लाइव पान पैलेस', TRUE);
SELECT setval(pg_get_serial_sequence('menu_categories', 'id'), COALESCE((SELECT MAX(id) FROM menu_categories), 1));
SELECT setval(pg_get_serial_sequence('menu_items', 'id'), COALESCE((SELECT MAX(id) FROM menu_items), 1));
INSERT INTO gallery (image_url, alt_text, category) VALUES ('/images/hero-wedding.webp', 'Pure vegetarian wedding catering and banquet setup by Maa Caterers', 'wedding');
INSERT INTO gallery (image_url, alt_text, category) VALUES ('/images/service-wedding.webp', 'Royal wedding catering setup by Maa Caterers', 'wedding');
INSERT INTO gallery (image_url, alt_text, category) VALUES ('/images/service-corporate.webp', 'Corporate event catering by Maa Caterers', 'corporate');
INSERT INTO gallery (image_url, alt_text, category) VALUES ('/images/service-birthday.webp', 'Birthday party catering setup by Maa Caterers', 'birthday');
INSERT INTO gallery (image_url, alt_text, category) VALUES ('/images/service-temple.webp', 'Temple event catering by Maa Caterers', 'temple');
INSERT INTO gallery (image_url, alt_text, category) VALUES ('/images/service-bhandara.webp', 'Bhandara catering service by Maa Caterers', 'bhandara');
INSERT INTO gallery (image_url, alt_text, category) VALUES ('/images/service-outdoor.webp', 'Outdoor catering setup by Maa Caterers', 'outdoor');
INSERT INTO gallery (image_url, alt_text, category) VALUES ('/images/service-reception.webp', 'Wedding reception catering by Maa Caterers', 'reception');
INSERT INTO gallery (image_url, alt_text, category) VALUES ('/images/service-engagement.webp', 'Engagement ceremony catering by Maa Caterers', 'engagement');
INSERT INTO gallery (image_url, alt_text, category) VALUES ('/images/google/google-cover.webp', 'Maa Caterers event setup from Google Business Profile', 'general');
INSERT INTO gallery (image_url, alt_text, category) VALUES ('/images/google/google-owner-post.webp', 'Maa Caterers celebration photo from Google Business Profile', 'general');
INSERT INTO gallery (image_url, alt_text, category) VALUES ('/images/google/google-review-ayush-1.webp', 'Maa Caterers event photo shared on Google', 'general');
INSERT INTO gallery (image_url, alt_text, category) VALUES ('/images/google/google-review-ayush-2.webp', 'Maa Caterers event photo shared on Google', 'general');
INSERT INTO testimonials (customer_name, customer_city, review, review_hi, rating, event_type, approved) VALUES ('Abhay Kant Meshram', 'Jabalpur', 'Very good catering service! The food was delicious, fresh, and enjoyed by all our guests. The staff was professional, punctual, and well-organized. Everything was managed smoothly for our housewarming ceremony. Highly recommended!', 'बहुत ही शानदार कैटरिंग सेवा! खाना बेहद स्वादिष्ट और ताज़ा था। स्टाफ बहुत ही प्रोफेशनल और समय का पाबंद था। हमारे गृह प्रवेश समारोह में सब कुछ बहुत सुचारू रूप से प्रबंधित हुआ।', 4, 'Housewarming', TRUE);
INSERT INTO testimonials (customer_name, customer_city, review, review_hi, rating, event_type, approved) VALUES ('Ayush Choudhary', 'Jabalpur', 'They provide very quality full food with the beautiful decoration', 'सुंदर सजावट के साथ बहुत ही उच्च गुणवत्ता का स्वादिष्ट भोजन प्रदान करते हैं।', 5, 'Wedding', TRUE);
INSERT INTO testimonials (customer_name, customer_city, review, review_hi, rating, event_type, approved) VALUES ('Vivan Soni', 'Jabalpur', 'The taste which you''ll never forget.', 'ऐसा स्वाद जिसे आप कभी नहीं भूलेंगे।', 5, 'Family Event', TRUE);
INSERT INTO testimonials (customer_name, customer_city, review, review_hi, rating, event_type, approved) VALUES ('Nayan Soni', 'Jabalpur', 'Very good Service and amazing person', 'बहुत ही अच्छी सेवा और बेहतरीन व्यवहार।', 5, 'Wedding', TRUE);
INSERT INTO testimonials (customer_name, customer_city, review, review_hi, rating, event_type, approved) VALUES ('Zoya', 'Jabalpur', 'The food tastes so good...', 'खाने का स्वाद बहुत ही लाजवाब है...', 5, 'Reception', TRUE);
COMMIT;