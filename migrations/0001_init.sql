-- PostgreSQL migration for historiographical dataset.
-- Defines core tables and seeds initial data that covers four eras,
-- with early records extending through year 13 AH.

BEGIN;

CREATE TYPE era AS ENUM ('SIRA', 'RASHIDUN', 'UMAYYAD', 'ABBASID');
CREATE TYPE source_type AS ENUM ('HADITH', 'HISTORICAL', 'BIOGRAPHY', 'OTHER');

CREATE TABLE persons (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  kunya TEXT,
  tribe TEXT,
  birth_year_ah INTEGER,
  death_year_ah INTEGER,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE locations (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  region TEXT,
  latitude DECIMAL(9, 6),
  longitude DECIMAL(9, 6),
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE sources (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  author TEXT,
  source_type source_type NOT NULL DEFAULT 'HISTORICAL',
  reference_url TEXT,
  citation_notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE events (
  id SERIAL PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  description TEXT,
  era era NOT NULL,
  year_ah INTEGER,
  start_date DATE,
  end_date DATE,
  location_id INTEGER REFERENCES locations(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE event_participants (
  event_id INTEGER REFERENCES events(id) ON DELETE CASCADE,
  person_id INTEGER REFERENCES persons(id) ON DELETE CASCADE,
  role TEXT,
  PRIMARY KEY (event_id, person_id)
);

CREATE TABLE event_sources (
  event_id INTEGER REFERENCES events(id) ON DELETE CASCADE,
  source_id INTEGER REFERENCES sources(id) ON DELETE CASCADE,
  excerpt TEXT,
  PRIMARY KEY (event_id, source_id)
);

CREATE INDEX idx_events_era_year ON events (era, year_ah);
CREATE INDEX idx_events_location ON events (location_id);

-- Seed data: people
INSERT INTO persons (id, name, kunya, tribe, birth_year_ah, death_year_ah, notes) VALUES
  (1, 'محمد بن عبد الله', 'أبو القاسم', 'قريش - بني هاشم', NULL, 11, 'النبي صلى الله عليه وسلم'),
  (2, 'أبو بكر الصديق', 'أبو بكر', 'قريش - بني تيم', 51, 13, 'أول الخلفاء الراشدين'),
  (3, 'عمر بن الخطاب', 'أبو حفص', 'قريش - بني عدي', 40, 23, 'ثاني الخلفاء الراشدين'),
  (4, 'عثمان بن عفان', 'أبو عبد الله', 'قريش - بني أمية', 47, 35, 'ثالث الخلفاء الراشدين'),
  (5, 'علي بن أبي طالب', 'أبو الحسن', 'قريش - بني هاشم', 30, 40, 'رابع الخلفاء الراشدين'),
  (6, 'معاوية بن أبي سفيان', 'أبو عبد الرحمن', 'قريش - بني أمية', 15, 60, 'مؤسس الدولة الأموية');

-- Seed data: locations
INSERT INTO locations (id, name, region, latitude, longitude, notes) VALUES
  (1, 'مكة', 'الحجاز', 21.389082, 39.857910, 'مركز الدعوة الأولى'),
  (2, 'المدينة المنورة', 'الحجاز', 24.524654, 39.569184, 'مركز الدولة الإسلامية في عهد النبي والخلفاء الراشدين'),
  (3, 'بدر', 'الحجاز', 23.779000, 38.790000, NULL),
  (4, 'صفين على الفرات', 'الشام', 35.530000, 39.320000, 'موقع المعركة بين علي ومعاوية'),
  (5, 'الزاب الأعلى', 'الجزيرة', 36.600000, 42.150000, 'موقع معركة الزاب التي أنهت الدولة الأموية');

-- Seed data: sources
INSERT INTO sources (id, title, author, source_type, reference_url, citation_notes) VALUES
  (1, 'سيرة ابن هشام', 'عبد الملك بن هشام', 'BIOGRAPHY', NULL, 'اعتماد للحقبة النبوية'),
  (2, 'تاريخ الطبري', 'محمد بن جرير الطبري', 'HISTORICAL', NULL, 'مرجع للتواريخ والروايات'),
  (3, 'الكامل في التاريخ', 'ابن الأثير', 'HISTORICAL', NULL, 'تفاصيل إضافية للحقب اللاحقة'),
  (4, 'صحيح البخاري', 'محمد بن إسماعيل البخاري', 'HADITH', NULL, 'نقول متعلقة بالأحداث ذات الطابع الحديثي');

-- Seed data: events
INSERT INTO events (id, slug, title, description, era, year_ah, start_date, end_date, location_id) VALUES
  (1, 'hijra-1ah', 'الهجرة إلى المدينة', 'خروج النبي صلى الله عليه وسلم وأبي بكر من مكة إلى المدينة وبداية التقويم الهجري.', 'SIRA', 1, '0622-09-24', '0622-09-27', 2),
  (2, 'badr-2ah', 'غزوة بدر الكبرى', 'أول معركة فاصلة بين المسلمين وقريش في السنة الثانية للهجرة.', 'SIRA', 2, '0624-03-17', '0624-03-17', 3),
  (3, 'farewell-pilgrimage-10ah', 'حجة الوداع', 'أدى النبي صلى الله عليه وسلم آخر حجة وخطب خطبة الوداع.', 'SIRA', 10, '0632-02-26', '0632-03-06', 1),
  (4, 'saqifah-11ah', 'اجتماع السقيفة وبيعة أبي بكر', 'تشاور الأنصار والمهاجرين في سقيفة بني ساعدة عقب وفاة النبي والبيعة الأولى لأبي بكر.', 'RASHIDUN', 11, '0632-06-08', '0632-06-08', 2),
  (5, 'quran-collection-12ah', 'جمع المصحف زمن أبي بكر', 'تكليف زيد بن ثابت بجمع القرآن في مصحف واحد بعد حروب الردة.', 'RASHIDUN', 12, '0633-06-01', '0633-08-01', 2),
  (6, 'siffin-37ah', 'معركة صفين', 'مواجهة بين علي ومعاوية على ضفاف الفرات أدت إلى التحكيم.', 'UMAYYAD', 37, '0657-07-01', '0657-07-31', 4),
  (7, 'zab-battle-132ah', 'معركة الزاب الأعلى', 'هزيمة مروان بن محمد أمام العباسيين وبداية الدولة العباسية.', 'ABBASID', 132, '0750-01-25', '0750-01-25', 5);

-- Seed data: event participants
INSERT INTO event_participants (event_id, person_id, role) VALUES
  (1, 1, 'قائد الحدث'),
  (1, 2, 'مرافق'),
  (2, 1, 'قائد الجيش'),
  (2, 2, 'قيادة راية المسلمين'),
  (3, 1, 'الخطيب والقائد'),
  (4, 2, 'المبايَع'),
  (4, 3, 'داعم للبيعة'),
  (5, 2, 'الخليفة المشرف'),
  (5, 3, 'مستشار'),
  (6, 5, 'قائد جيش الخلافة'),
  (6, 6, 'قائد جيش الشام'),
  (7, 6, 'القائد الأموي'),
  (7, 3, 'ينقل المصادر عبر الرواة');

-- Seed data: event sources
INSERT INTO event_sources (event_id, source_id, excerpt) VALUES
  (1, 1, 'تفاصيل الهجرة وخط السير إلى قباء.'),
  (1, 2, 'توقيت الهجرة وبداية التاريخ الهجري.'),
  (2, 1, 'أسماء المشاركين في بدر وتقسيم الغنائم.'),
  (2, 2, 'وصف المعركة وأعداد الجيشين.'),
  (3, 1, 'نص خطبة الوداع.'),
  (3, 4, 'أحاديث الأحكام في حجة الوداع.'),
  (4, 2, 'رواية اجتماع الأنصار والمهاجرين.'),
  (5, 2, 'أسباب جمع القرآن بعد اليمامة.'),
  (6, 3, 'تفاصيل سير المعركة والتحكيم.'),
  (7, 3, 'سرد سقوط الدولة الأموية وبداية العباسية.');

COMMIT;
