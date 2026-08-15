// القائمة الكاملة لأصناف مطعم رزان
const menuData = [
    // الأكلات الشرقية (oriental)
    { name: "قوزي رزان بالفخار", price: "26,000 د.ع", category: "oriental" },
    { name: "قوزي لحم", price: "25,000 د.ع", category: "oriental" },
    { name: "قوزي الشام لحم", price: "25,000 د.ع", category: "oriental" },
    { name: "قوزي الشام دجاج", price: "21,000 د.ع", category: "oriental" },
    { name: "قوزي مكس", price: "22,000 د.ع", category: "oriental" },
    { name: "نصف دجاجة على الأرز", price: "16,000 د.ع", category: "oriental" },
    { name: "دجاجة على الأرز", price: "26,000 د.ع", category: "oriental" },
    { name: "مقلوبة لحم", price: "22,000 د.ع", category: "oriental" },
    { name: "مقلوبة دجاج", price: "21,000 د.ع", category: "oriental" },
    { name: "تشريب لحم", price: "25,000 د.ع", category: "oriental" },
    { name: "تشريب دجاج", price: "21,000 د.ع", category: "oriental" },
    { name: "تشريب شاورما لحم", price: "20,000 د.ع", category: "oriental" },
    { name: "تشريب شاورما دجاج", price: "18,000 د.ع", category: "oriental" },
    { name: "قاورما لحم", price: "21,000 د.ع", category: "oriental" },
    { name: "قاورما دجاج", price: "18,000 د.ع", category: "oriental" },
    { name: "دليمية", price: "25,000 د.ع", category: "oriental" },
    { name: "دولمة", price: "16,000 د.ع", category: "oriental" },
    { name: "شاورما لحم على الأرز", price: "20,000 د.ع", category: "oriental" },
    { name: "شاورما دجاج على الأرز", price: "18,000 د.ع", category: "oriental" },
    { name: "نصف مندي دجاج", price: "10,000 د.ع", category: "oriental" },
    { name: "مندي دجاج", price: "16,000 د.ع", category: "oriental" },
    { name: "مندي لحم", price: "25,000 د.ع", category: "oriental" },
    { name: "برياني لحم", price: "21,000 د.ع", category: "oriental" },
    { name: "برياني دجاج", price: "18,000 د.ع", category: "oriental" },
    { name: "كبسة دجاج", price: "18,000 د.ع", category: "oriental" },
    { name: "كبسة لحم", price: "25,000 د.ع", category: "oriental" },
    { name: "منسف أردني", price: "50,000 د.ع", category: "oriental" },
    { name: "سمك مسكوف", price: "18,000 د.ع", category: "oriental" },
    { name: "مطبك سمك", price: "26,000 د.ع", category: "oriental" },

    // المشويات (grills)
    { name: "كباب لحم متر", price: "60,000 د.ع", category: "grills" },
    { name: "كباب دجاج متر", price: "40,000 د.ع", category: "grills" },
    { name: "كباب لحم", price: "22,000 د.ع", category: "grills" },
    { name: "نصف كباب لحم", price: "11,000 د.ع", category: "grills" },
    { name: "كباب دجاج", price: "18,000 د.ع", category: "grills" },
    { name: "نصف كباب دجاج", price: "9,000 د.ع", category: "grills" },
    { name: "كباب كردي", price: "22,000 د.ع", category: "grills" },
    { name: "نصف كباب كردي", price: "11,000 د.ع", category: "grills" },
    { name: "كباب هندي", price: "22,000 د.ع", category: "grills" },
    { name: "نصف كباب هندي", price: "11,000 د.ع", category: "grills" },
    { name: "كباب خشخاش", price: "22,000 د.ع", category: "grills" },
    { name: "نصف كباب خشخاش", price: "11,000 د.ع", category: "grills" },
    { name: "كباب باذنجان", price: "22,000 د.ع", category: "grills" },
    { name: "نصف كباب باذنجان", price: "11,000 د.ع", category: "grills" },
    { name: "تكة لحم", price: "23,000 د.ع", category: "grills" },
    { name: "نصف تكة لحم", price: "13,000 د.ع", category: "grills" },
    { name: "تكة دجاج", price: "18,000 د.ع", category: "grills" },
    { name: "نصف تكة دجاج", price: "9,000 د.ع", category: "grills" },
    { name: "شيش طاووق", price: "18,000 د.ع", category: "grills" },
    { name: "نصف شيش طاووق", price: "9,000 د.ع", category: "grills" },
    { name: "مشاوي مشكلة", price: "28,000 د.ع", category: "grills" },
    { name: "مشاوي مشكلة دجاج", price: "24,000 د.ع", category: "grills" },
    { name: "مشاوي مشكلة لحوم", price: "45,000 د.ع", category: "grills" },
    { name: "دجاج مسحب", price: "18,000 د.ع", category: "grills" },
    { name: "دجاج مسحب بالليمون", price: "18,000 د.ع", category: "grills" },
    { name: "دجاج مسحب بالفطر والليمون", price: "18,000 د.ع", category: "grills" },
    { name: "دجاج مسحب بدبس الرمان", price: "18,000 د.ع", category: "grills" },
    { name: "عرايس لحم", price: "16,000 د.ع", category: "grills" },
    { name: "عرايس دجاج", price: "15,000 د.ع", category: "grills" },
    { name: "طبق رزان الخاص", price: "100,000 د.ع", category: "grills" },
    { name: "طبق رزان لحوم", price: "110,000 د.ع", category: "grills" },
    { name: "كباب علي نازك", price: "23,000 د.ع", category: "grills" },
    { name: "ضلوع مشوية على الفحم", price: "25,000 د.ع", category: "grills" },
    { name: "أجنحة مشوية على الفحم", price: "13,000 د.ع", category: "grills" },
    { name: "كفتة بدبس الرمان", price: "22,000 د.ع", category: "grills" },
    { name: "كفتة بالراشي", price: "20,000 د.ع", category: "grills" },

    // الشاورما (shawarma)
    { name: "طبق شاورما رزان", price: "21,000 د.ع", category: "shawarma" },
    { name: "قوزي شاورما لحم", price: "21,000 د.ع", category: "shawarma" },
    { name: "قوزي شاورما دجاج", price: "18,000 د.ع", category: "shawarma" },
    { name: "طبق شاورما لحم", price: "21,000 د.ع", category: "shawarma" },
    { name: "نصف طبق شاورما لحم", price: "11,000 د.ع", category: "shawarma" },
    { name: "طبق شاورما دجاج", price: "18,000 د.ع", category: "shawarma" },
    { name: "نصف طبق شاورما دجاج", price: "9,000 د.ع", category: "shawarma" },
    { name: "طبق شاورما لحم عربي", price: "16,000 د.ع", category: "shawarma" },
    { name: "طبق شاورما دجاج عربي", price: "13,000 د.ع", category: "shawarma" },
    { name: "صاج شاورما لحم", price: "7,000 د.ع", category: "shawarma" },
    { name: "صاج شاورما دجاج", price: "6,000 د.ع", category: "shawarma" },
    { name: "عرايس شاورما لحم", price: "11,000 د.ع", category: "shawarma" },
    { name: "عرايس شاورما دجاج", price: "9,000 د.ع", category: "shawarma" },
    { name: "ساندويتش شاورما لحم", price: "7,000 د.ع", category: "shawarma" },
    { name: "ساندويتش شاورما دجاج", price: "6,000 د.ع", category: "shawarma" },
    { name: "لقم مكس رزان", price: "16,000 د.ع", category: "shawarma" },
    { name: "صاج بانيه لحم", price: "9,000 د.ع", category: "shawarma" },
    { name: "صاج بانيه دجاج", price: "8,000 د.ع", category: "shawarma" },

    // الوجبات السريعة (fastfood)
    { name: "رزان برجر", price: "13,000 د.ع", category: "fastfood" },
    { name: "كلاسيك برجر", price: "6,000 د.ع", category: "fastfood" },
    { name: "تشيز برجر", price: "7,000 د.ع", category: "fastfood" },
    { name: "مشروم برجر", price: "7,000 د.ع", category: "fastfood" },
    { name: "باربيكيو برجر", price: "7,000 د.ع", category: "fastfood" },
    { name: "هالابينو برجر", price: "7,000 د.ع", category: "fastfood" },
    { name: "دبل برجر", price: "10,000 د.ع", category: "fastfood" },
    { name: "برجر دجاج", price: "5,000 د.ع", category: "fastfood" },
    { name: "بانيه برجر لحم", price: "8,000 د.ع", category: "fastfood" },
    { name: "بانيه برجر دجاج", price: "7,000 د.ع", category: "fastfood" },
    { name: "صاج إيطالي لحم", price: "8,000 د.ع", category: "fastfood" },
    { name: "صاج إيطالي دجاج", price: "7,000 د.ع", category: "fastfood" },
    { name: "ساندويتش زنجر", price: "5,000 د.ع", category: "fastfood" },
    { name: "ساندويتش فيليه", price: "5,000 د.ع", category: "fastfood" },

    // الكنتاكي (kentucky)
    { name: "كنتاكي 3 قطع", price: "8,000 د.ع", category: "kentucky" },
    { name: "كنتاكي 6 قطع", price: "16,000 د.ع", category: "kentucky" },
    { name: "كنتاكي 9 قطع", price: "22,000 د.ع", category: "kentucky" },
    { name: "كنتاكي 15 قطعة", price: "36,000 د.ع", category: "kentucky" },
    { name: "ستربس 4 قطع", price: "8,000 د.ع", category: "kentucky" },
    { name: "ستربس 6 قطع", price: "12,000 د.ع", category: "kentucky" },
    { name: "ستربس 10 قطع", price: "18,000 د.ع", category: "kentucky" },
    { name: "ريزو", price: "7,000 د.ع", category: "kentucky" },
    { name: "وجبة أطفال", price: "6,000 د.ع", category: "kentucky" },
    { name: "بوكس رزان", price: "9,000 د.ع", category: "kentucky" },

    // المطبخ الغربي (western)
    { name: "فوتوتشيني ألفريدو دجاج", price: "9,000 د.ع", category: "western" },
    { name: "فوتوتشيني شرائح لحم", price: "11,000 د.ع", category: "western" },
    { name: "سباغيتي بولونيز", price: "10,000 د.ع", category: "western" },
    { name: "باستا بشاميل وجبن", price: "10,000 د.ع", category: "western" },
    { name: "باستا جبنة شيدر", price: "10,000 د.ع", category: "western" },
    { name: "كوردون بلو دجاج", price: "19,000 د.ع", category: "western" },
    { name: "كوردون بلو لحم", price: "22,000 د.ع", category: "western" },
    { name: "سكالوب دجاج", price: "15,000 د.ع", category: "western" },
    { name: "سكالوب دجاج بصلصة الأجبان", price: "18,000 د.ع", category: "western" },
    { name: "لازانيا بولونيز", price: "13,000 د.ع", category: "western" },
    { name: "لازانيا دجاج", price: "11,000 د.ع", category: "western" },
    { name: "سكالوب لحم", price: "18,000 د.ع", category: "western" },
    { name: "فيليه سمك مع أرز أحمر", price: "20,000 د.ع", category: "western" },
    { name: "فيليه سمك بالصوص المكسيكي", price: "15,000 د.ع", category: "western" },
    { name: "ستيك رويال", price: "22,000 د.ع", category: "western" },
    { name: "ستيك مشوي بصوص الباربيكيو", price: "22,000 د.ع", category: "western" },
    { name: "ستيك مشوي بصوص الفطر", price: "22,000 د.ع", category: "western" },
    { name: "ستيك مشوي", price: "22,000 د.ع", category: "western" },
    { name: "ستيك بالفلفل", price: "22,000 د.ع", category: "western" },
    { name: "ستيك مشوي بالليمون", price: "22,000 د.ع", category: "western" },
    { name: "بيكاتا لحم", price: "20,000 د.ع", category: "western" },
    { name: "كاري لحم", price: "20,000 د.ع", category: "western" },
    { name: "فاهيتا لحم", price: "20,000 د.ع", category: "western" },
    { name: "ستيك دجاج بالفطر", price: "20,000 د.ع", category: "western" },
    { name: "ستيك دجاج بالباربيكيو", price: "20,000 د.ع", category: "western" },
    { name: "ستيك دجاج تورنيدو", price: "20,000 د.ع", category: "western" },
    { name: "ستيك دجاج بالصلصة البيضاء", price: "20,000 د.ع", category: "western" },
    { name: "بيكاتا دجاج", price: "18,000 د.ع", category: "western" },
    { name: "شرائح صدر دجاج هندي", price: "18,000 د.ع", category: "western" },
    { name: "كاري دجاج", price: "18,000 د.ع", category: "western" },
    { name: "فاهيتا دجاج", price: "18,000 د.ع", category: "western" },
    { name: "حساء الفطر", price: "3,000 د.ع", category: "western" },
    { name: "بطاطا مقلية (فينجر)", price: "5,000 د.ع", category: "western" },
    { name: "بطاطا مقلية بالجبن", price: "6,000 د.ع", category: "western" },

    // البيتزا والمعجنات (pizza)
    { name: "بيتزا شاورما لحم", price: "صغير 10,000 / وسط 16,000 / كبير 20,000 د.ع", category: "pizza" },
    { name: "بيتزا شاورما دجاج", price: "صغير 9,000 / وسط 15,000 / كبير 18,000 د.ع", category: "pizza" },
    { name: "بيتزا ببروني", price: "صغير 10,000 / وسط 16,000 / كبير 20,000 د.ع", category: "pizza" },
    { name: "بيتزا مارغريتا", price: "صغير 7,000 / وسط 11,000 / كبير 16,000 د.ع", category: "pizza" },
    { name: "بيتزا الفصول الأربعة", price: "صغير 10,000 / وسط 16,000 / كبير 20,000 د.ع", category: "pizza" },
    { name: "بيتزا خضار", price: "صغير 7,000 / وسط 10,000 / كبير 15,000 د.ع", category: "pizza" },
    { name: "بيتزا رزان (70 سم)", price: "52,000 د.ع", category: "pizza" },
    { name: "بيدي تركية (Pide)", price: "8,000 د.ع", category: "pizza" },
    { name: "فطائر مشكلة (6 قطع)", price: "11,000 د.ع", category: "pizza" },

    // المقبلات والسلطات (appetizers)
    { name: "حمص بطحينة", price: "4,000 د.ع", category: "appetizers" },
    { name: "متبل / بابا غنوج", price: "4,000 د.ع", category: "appetizers" },
    { name: "جاجيك", price: "4,000 د.ع", category: "appetizers" },
    { name: "سلطة روسية", price: "4,000 د.ع", category: "appetizers" },
    { name: "سلطة تفاحية", price: "4,000 د.ع", category: "appetizers" },
    { name: "رمانة", price: "4,000 د.ع", category: "appetizers" },
    { name: "سلطة دجاج", price: "4,000 د.ع", category: "appetizers" },
    { name: "سلطة باذنجان", price: "4,000 د.ع", category: "appetizers" },
    { name: "سلطة ملفوف (لهانة)", price: "4,000 د.ع", category: "appetizers" },
    { name: "زيتون حلبي", price: "4,000 د.ع", category: "appetizers" },
    { name: "شوندر", price: "4,000 د.ع", category: "appetizers" },
    { name: "مقبلات مشكلة (وسط)", price: "6,000 د.ع", category: "appetizers" },
    { name: "مقبلات مشكلة (كبير)", price: "9,000 د.ع", category: "appetizers" },
    { name: "سلطة رزان الخاصة", price: "9,000 د.ع", category: "appetizers" },
    { name: "سلطة دايت", price: "6,000 د.ع", category: "appetizers" },
    { name: "سلطة تونة", price: "6,000 د.ع", category: "appetizers" },
    { name: "سلطة فتوش", price: "6,000 د.ع", category: "appetizers" },
    { name: "سلطة جرجير بالرمان", price: "6,000 د.ع", category: "appetizers" },
    { name: "سلطة جرجير باللبنة", price: "6,000 د.ع", category: "appetizers" },
    { name: "سلطة جرجير بالحلوم", price: "6,000 د.ع", category: "appetizers" },
    { name: "سلطة يونانية", price: "6,000 د.ع", category: "appetizers" },
    { name: "سلطة سيزر", price: "7,000 د.ع", category: "appetizers" },
    { name: "سلطة الشيف", price: "7,000 د.ع", category: "appetizers" },
    { name: "لبنة بالأعشاب", price: "6,000 د.ع", category: "appetizers" },
    { name: "سلطة شرقية", price: "6,000 د.ع", category: "appetizers" },
    { name: "تبولة", price: "6,000 د.ع", category: "appetizers" },
    { name: "سلطة بروكلي", price: "6,000 د.ع", category: "appetizers" },

    // الحجز المسبق والبوكسات (boxes)
    { name: "خروف مشوي كامل على الأرز", price: "800,000 د.ع", category: "boxes" },
    { name: "نصف خروف مشوي على الأرز", price: "400,000 د.ع", category: "boxes" },
    { name: "ربع خروف مشوي على الأرز", price: "200,000 د.ع", category: "boxes" },
    { name: "بوكس رزان (كبير)", price: "12,000 د.ع", category: "boxes" },
    { name: "بوكس رزان (وسط)", price: "10,000 د.ع", category: "boxes" },
    { name: "بوكس رزان (صغير)", price: "8,000 د.ع", category: "boxes" },
    { name: "بوكس أطفال", price: "6,000 د.ع", category: "boxes" },

    // المشروبات والقهوة (drinks)
    { name: "كافيه لاتيه", price: "4,000 د.ع", category: "drinks" },
    { name: "أمريكانو", price: "4,000 د.ع", category: "drinks" },
    { name: "موكا", price: "4,000 د.ع", category: "drinks" },
    { name: "موكا كراميل", price: "4,000 د.ع", category: "drinks" },
    { name: "موكا دارك", price: "4,000 د.ع", category: "drinks" },
    { name: "آيس كوفي", price: "4,000 د.ع", category: "drinks" },
    { name: "آيس كوفي كراميل", price: "4,000 د.ع", category: "drinks" },
    { name: "آيس بستاشيو", price: "4,000 د.ع", category: "drinks" },
    { name: "آيس كوفي كيندر", price: "4,000 د.ع", category: "drinks" },
    { name: "آيس كراميل ماكياتو", price: "4,000 د.ع", category: "drinks" },
    { name: "شاي", price: "500 د.ع", category: "drinks" },
    { name: "شاي بالليمون", price: "2,000 د.ع", category: "drinks" },
    { name: "شاي أخضر", price: "1,000 د.ع", category: "drinks" },
    { name: "قهوة جكليتية", price: "3,000 د.ع", category: "drinks" },
    { name: "قهوة بالبندق", price: "3,000 د.ع", category: "drinks" },
    { name: "قهوة تركية (وسط)", price: "3,000 د.ع", category: "drinks" },
    { name: "قهوة تركية (سادة)", price: "3,000 د.ع", category: "drinks" },
    { name: "قهوة فرنسية", price: "3,000 د.ع", category: "drinks" },
    { name: "إسبريسو", price: "3,000 د.ع", category: "drinks" },
    { name: "إسبريسو ماكياتو", price: "3,000 د.ع", category: "drinks" },
    { name: "نسكافيه", price: "4,000 د.ع", category: "drinks" },
    { name: "كابتشينو", price: "4,000 د.ع", category: "drinks" },
    { name: "هوت شوكليت", price: "4,000 د.ع", category: "drinks" },

    // العصائر والموهيتو (juices)
    { name: "عصير برتقال طازج", price: "4,000 د.ع", category: "juices" },
    { name: "عصير ليمون طازج", price: "4,000 د.ع", category: "juices" },
    { name: "عصير بطيخ", price: "4,000 د.ع", category: "juices" },
    { name: "عصير أناناس", price: "4,000 د.ع", category: "juices" },
    { name: "عصير فراولة", price: "3,000 د.ع", category: "juices" },
    { name: "موز بالحليب", price: "3,000 د.ع", category: "juices" },
    { name: "عصير رمان طازج", price: "5,000 د.ع", category: "juices" },
    { name: "برتقال وليمون", price: "4,000 د.ع", category: "juices" },
    { name: "ليمون ونعناع", price: "4,000 د.ع", category: "juices" },
    { name: "موز وفراولة", price: "4,000 د.ع", category: "juices" },
    { name: "موز وأوريو", price: "4,000 د.ع", category: "juices" },
    { name: "موز وحليب بالعسل والمكسرات", price: "4,000 د.ع", category: "juices" },
    { name: "كوكتيل فواكه", price: "5,000 د.ع", category: "juices" },
    { name: "طبق فواكه مشكلة", price: "7,000 د.ع", category: "juices" },
    { name: "موهيتو فراولة", price: "4,000 د.ع", category: "juices" },
    { name: "موهيتو توت", price: "4,000 د.ع", category: "juices" },
    { name: "موهيتو كرز", price: "4,000 د.ع", category: "juices" },
    { name: "موهيتو نعناع", price: "4,000 د.ع", category: "juices" },
    { name: "موهيتو علك", price: "4,000 د.ع", category: "juices" },
    { name: "موهيتو بلو", price: "4,000 د.ع", category: "juices" },
    { name: "موهيتو مكسيكي", price: "4,000 د.ع", category: "juices" },
    { name: "ميلك شيك كراميل", price: "5,000 د.ع", category: "juices" },
    { name: "ميلك شيك لوتس", price: "5,000 د.ع", category: "juices" },
    { name: "ميلك شيك بستاشيو", price: "5,000 د.ع", category: "juices" },
    { name: "ميلك شيك كيندر", price: "5,000 د.ع", category: "juices" },
    { name: "ميلك شيك فانيلا", price: "5,000 د.ع", category: "juices" },
    { name: "ميلك شيك فراولة", price: "5,000 د.ع", category: "juices" },
    { name: "ميلك شيك جالكسي", price: "5,000 د.ع", category: "juices" },
    { name: "بيبسي / ميرندا / سفن أب", price: "1,000 د.ع", category: "juices" },
    { name: "كولا / ميرندا (ماكينة)", price: "1,000 د.ع", category: "juices" },
    { name: "لبن أربيل", price: "1,000 د.ع", category: "juices" },
    { name: "ماء معدني", price: "500 د.ع", category: "juices" },

    // الحلويات والأيس كريم (desserts)
    { name: "كريب شوكولاتة", price: "4,000 د.ع", category: "desserts" },
    { name: "كريب لوتس", price: "5,000 د.ع", category: "desserts" },
    { name: "كريب أوريو", price: "5,000 د.ع", category: "desserts" },
    { name: "كريب بستاشيو", price: "5,000 د.ع", category: "desserts" },
    { name: "كريب فواكه", price: "5,000 د.ع", category: "desserts" },
    { name: "كريب رول", price: "5,000 د.ع", category: "desserts" },
    { name: "كريب سوشي", price: "5,000 د.ع", category: "desserts" },
    { name: "كريب فوتوتشيني", price: "5,000 د.ع", category: "desserts" },
    { name: "كريب مكس", price: "5,000 د.ع", category: "desserts" },
    { name: "كأس آيس كريم (وسط)", price: "3,000 د.ع", category: "desserts" },
    { name: "كأس آيس كريم (كبير)", price: "4,000 د.ع", category: "desserts" },
    { name: "آيس كريم بالمكسرات", price: "5,000 د.ع", category: "desserts" },
    { name: "بان كيك شوكولاتة", price: "5,000 د.ع", category: "desserts" },
    { name: "بان كيك لوتس", price: "5,000 د.ع", category: "desserts" },
    { name: "بان كيك أوريو", price: "5,000 د.ع", category: "desserts" },
    { name: "بان كيك بستاشيو", price: "5,000 د.ع", category: "desserts" },
    { name: "قطع كيك مشكلة", price: "3,000 د.ع", category: "desserts" },
    { name: "سان سيباستيان", price: "5,000 د.ع", category: "desserts" },
    { name: "كيك بالحليب (تريليتشا)", price: "4,000 د.ع", category: "desserts" },
    { name: "كيك شوكولاتة", price: "4,000 د.ع", category: "desserts" },
    { name: "كيك لوتس", price: "4,000 د.ع", category: "desserts" },
    { name: "كيك بستاشيو", price: "4,000 د.ع", category: "desserts" },
    { name: "كاسات الحلى الباردة", price: "4,000 د.ع", category: "desserts" },
    { name: "تشيز كيك", price: "3,000 د.ع", category: "desserts" },
    { name: "براونيز", price: "5,000 د.ع", category: "desserts" },
    { name: "قالب كيك (صغير)", price: "18,000 د.ع", category: "desserts" },
    { name: "قالب كيك (كبير)", price: "30,000 د.ع", category: "desserts" }
];

// دالة عرض العناصر حسب القسم المحدد
function displayMenuItems(category) {
    const container = document.getElementById('menuItems');
    if (!container) return;
    
    container.innerHTML = '';
    
    const filteredItems = menuData.filter(item => item.category === category);
        
    filteredItems.forEach(item => {
        const card = document.createElement('div');
        card.className = 'menu-card';
        card.innerHTML = `
            <div class="menu-info">
                <h3>${item.name}</h3>
                <span class="price">${item.price}</span>
            </div>
        `;
        container.appendChild(card);
    });
}

// التشغيل والربط عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', () => {
    // العرض الافتراضي لأول قسم (الأكلات الشرقية)
    displayMenuItems('oriental');
    
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const category = btn.getAttribute('data-category');
            displayMenuItems(category);
        });
    });

    // التحكم بقائمة الموبايل
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }
});