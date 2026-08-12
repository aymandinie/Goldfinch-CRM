/* Goldfinch — UI localisation (English ⇄ Bahasa Melayu).
   Malay terms follow the conventions used in the Malay interfaces of Google, Apple and WhatsApp
   (Utama, Ganjaran, Baucar, Tebus, Tetapan, Peringkat, Ansuran, Pemberitahuan…) — clean, standard,
   widely understood, not literal.
   localizeDOM(root) runs after each render: when GF_LANG==='ms' it localises text nodes +
   placeholder/title/aria-label. For every text node it FIRST tries an exact-match dictionary (MS);
   if that misses it tries an ordered array of PATTERN rules (MP) — [regExp, replacement] where the
   regExp is anchored (^…$) to the trimmed node and the replacement (string with $1/$2… or a function)
   rebuilds the Malay text while preserving embedded DATA (numbers, money, grams, dates, names, codes).
   The FIRST matching pattern wins, so specific composites are listed before generic single-token rules.
   Member/outlet names, campaign/voucher codes, IDs, emails, product SKUs ("X Emas #"), month tokens
   and BNPL brand names (Atome, Shopee PayLater, WhatsApp, QR, CSV, HQ, PDPA…) are never translated. */
(function () {
  var MS = {
    /* ---- nav / sections ---- */
    'Home': 'Utama', 'Card': 'Kad', 'Rewards': 'Ganjaran', 'Refer': 'Rujuk', 'Profile': 'Profil',
    'Dashboard': 'Papan Pemuka', 'Membership': 'Keahlian', 'All Members': 'Semua Ahli',
    'Installments': 'Ansuran', 'Broadcasts': 'Siaran', 'Sales & Reports': 'Jualan & Laporan',
    'Sales records': 'Rekod Jualan', 'Settings': 'Tetapan', 'Vouchers': 'Baucar', 'Referrals': 'Rujukan',
    'Tiers & Earn Rules': 'Peringkat (Tier) & Peraturan Mata', 'My Outlet': 'Cawangan Saya',
    'Overview': 'Gambaran Keseluruhan', 'Reports': 'Laporan', 'Company': 'Syarikat', 'Team': 'Pasukan',
    'Integrations': 'Integrasi', 'Outlets': 'Cawangan',

    /* ---- buttons / actions ---- */
    'New Sale': 'Jualan Baharu', 'Add Member': 'Tambah Ahli', 'Save': 'Simpan', 'Save changes': 'Simpan Perubahan',
    'Create voucher': 'Cipta Baucar', 'Cancel': 'Batal', 'Delete': 'Padam', 'Edit': 'Edit', 'View': 'Lihat',
    'Open': 'Buka', 'Close': 'Tutup', 'Back': 'Kembali', 'Search': 'Cari', 'Apply': 'Guna', 'Filter': 'Tapis',
    'Redeem': 'Tebus', 'Claim': 'Tuntut', 'Confirm': 'Sahkan', 'Approve': 'Lulus', 'Export': 'Eksport',
    'Upload CSV': 'Muat Naik CSV', 'Download CSV': 'Muat Turun CSV', 'Add item': 'Tambah Item',
    'Issue Voucher': 'Keluarkan Baucar', 'Issue': 'Keluarkan', 'Redeem Points': 'Tebus Mata',
    'Adjust Points': 'Laras Mata', 'Edit Profile': 'Edit Profil', 'Send': 'Hantar', 'Continue': 'Teruskan',
    'View all': 'Lihat semua', 'View member': 'Lihat Ahli', 'Void / refund': 'Batal / Bayar Balik',
    'Add Member ': 'Tambah Ahli', 'Save sale': 'Simpan Jualan', 'Record sale': 'Rekod Jualan',
    'Edit outlet': 'Edit Cawangan', 'Redeem in-store': 'Tebus di Kedai', 'Claim →': 'Tuntut →',
    'Next': 'Seterusnya', 'Prev': 'Sebelum', 'Mark all read': 'Tanda semua dibaca',
    'Scan QR': 'Imbas QR', 'Enrol new': 'Daftar baharu', 'Browse active…': 'Semak imbas yang aktif…',
    'Sign out': 'Log keluar', 'Back to reports': 'Kembali ke laporan', 'Upload provider data': 'Muat naik data pembekal',
    'View full log': 'Lihat log penuh', 'View rules': 'Lihat peraturan', 'view rate card →': 'lihat kad kadar →',
    'Add item ': 'Tambah Item',

    /* ---- labels / stats ---- */
    'Points': 'Mata', 'Redeemable': 'Boleh Tebus', 'Status': 'Status', 'Balance': 'Baki',
    'Total spend': 'Jumlah Perbelanjaan', 'Total Members': 'Jumlah Ahli', 'Active Members': 'Ahli Aktif',
    'Tier': 'Peringkat (Tier)', 'Member': 'Ahli', 'Members': 'Ahli', 'Customer': 'Pelanggan', 'Customers': 'Pelanggan',
    'Outlet': 'Cawangan', 'Payment': 'Pembayaran', 'Payment Method': 'Kaedah Pembayaran', 'Invoice': 'Invois',
    'Date': 'Tarikh', 'Amount': 'Jumlah', 'Grams': 'Gram', 'Category': 'Kategori', 'Grade': 'Gred',
    'Top Category': 'Kategori Teratas', 'Last Purchase': 'Pembelian Terakhir', 'Last purchase': 'Pembelian terakhir',
    'Spend': 'Perbelanjaan', 'Expires': 'Tamat Tempoh', 'Active': 'Aktif', 'Used': 'Telah Guna',
    'Expired': 'Luput', 'Locked': 'Terkunci', 'Language': 'Bahasa', 'Help & Support': 'Bantuan & Sokongan',
    'Help & support': 'Bantuan & sokongan', 'Personal Info': 'Maklumat Peribadi', 'Purchase History': 'Sejarah Pembelian',
    'Points Activity': 'Aktiviti Mata', 'Points activity': 'Aktiviti mata', 'Message Preferences': 'Keutamaan Mesej',
    'Installment Plans': 'Pelan Ansuran', 'Notifications': 'Pemberitahuan', 'Recent Activity': 'Aktiviti Terkini',
    'Recent Earnings': 'Perolehan Terkini', 'Earned': 'Diperoleh', 'Redeemed': 'Ditebus', 'redeemed': 'ditebus',
    'Description': 'Penerangan', 'Terms': 'Terma', 'Terms & conditions': 'Terma & Syarat', 'Code': 'Kod',
    'Eligible tier': 'Peringkat (Tier) Layak', 'Discount value': 'Nilai Diskaun', 'My Vouchers': 'Baucar Saya',
    'Membership Card': 'Kad Keahlian', 'Your purchases': 'Pembelian Anda', 'Your installments': 'Ansuran Anda',
    'Tier Status': 'Status Peringkat (Tier)', 'Revenue': 'Hasil', 'Transactions': 'Transaksi', 'Avg sale': 'Purata Jualan',
    'Grams sold': 'Gram Terjual', 'Reward': 'Ganjaran', 'Reward due': 'Ganjaran Tertunggak', 'Rewarded': 'Diberi Ganjaran',
    'Pending join': 'Menunggu Sertai', 'Referred friend': 'Rakan Dirujuk', 'Referrer': 'Perujuk',
    'Voucher expiry': 'Tamat Baucar', 'Status points': 'Mata Status', 'Redeemable points': 'Mata Boleh Tebus',
    'Claim a reward': 'Tuntut Ganjaran', 'Redeem your points': 'Tebus Mata Anda', 'Settled': 'Selesai',
    'Voided': 'Dibatal', 'Points balance': 'Baki Mata', 'Points Balance': 'Baki Mata',
    'How your tier works': 'Cara Peringkat Anda Berfungsi', 'How to redeem in-store': 'Cara Tebus di Kedai',
    'spend on rewards': 'belanja untuk ganjaran', 'keeps your tier': 'mengekalkan peringkat anda',
    'redeemable points · spendable': 'mata boleh tebus · boleh dibelanja', 'Member profile': 'Profil Ahli',
    'Design code': 'Kod Reka Bentuk', 'Units sold': 'Unit Terjual', 'Material': 'Bahan', 'Voucher detail': 'Butiran Baucar',
    'Frequently asked': 'Soalan Lazim', 'Point conversion': 'Penukaran Mata', 'Full name': 'Nama Penuh',
    'Phone': 'Telefon', 'Email': 'E-mel', 'IC Number': 'No. Kad Pengenalan', 'Joined': 'Menyertai',
    'DOB': 'Tarikh Lahir', 'Design': 'Reka Bentuk', 'Value': 'Nilai', 'Value Off': 'Potongan Nilai',
    'Total': 'Jumlah', 'Item': 'Item', 'Items': 'Item', 'Line total': 'Jumlah baris', 'Gross': 'Kasar',
    'gross / invoice': 'kasar / invois', 'Net paid': 'Bersih dibayar', 'Points awarded': 'Mata diberikan',
    'Entered by': 'Dimasukkan oleh', 'INVOICE NUMBER': 'NOMBOR INVOIS', 'Invoices': 'Invois',
    'Invoice · sales record': 'Invois · rekod jualan', 'SALE DATE / TIME': 'TARIKH / MASA JUALAN',
    'PAYMENT METHOD': 'KAEDAH PEMBAYARAN', 'Paying by': 'Bayar dengan', 'sales records': 'rekod jualan',
    'Grade · Grams': 'Gred · Gram', 'Started': 'Dimulakan', 'Last synced': 'Segerak kali akhir',
    'Sale date drives every report. Backdating beyond 7 days needs HQ Admin.': 'Tarikh jualan menentukan setiap laporan. Tarikh lampau melebihi 7 hari perlukan HQ Admin.',
    '— applies to installment (Atome) purchases too. Gold bars default upah 0.': '— turut terpakai untuk pembelian ansuran (Atome). Jongkong emas: upah lalai 0.',
    'not voucher-eligible': 'tidak layak baucar', 'One voucher per transaction': 'Satu baucar setiap transaksi',
    'scan or type a code · one per transaction': 'imbas atau taip kod · satu setiap transaksi',
    'Term': 'Tempoh', 'Est. instalment': 'Anggaran ansuran', 'Frequency': 'Kekerapan', 'Monthly': 'Bulanan',
    'Atome file': 'Fail Atome', 'Shopee file': 'Fail Shopee', 'Grab file': 'Fail Grab',
    'Interaction Timeline': 'Garis Masa Interaksi', 'Purchase value trend': 'Trend nilai pembelian',
    'Purchase reward': 'Ganjaran pembelian', 'Purchases': 'Pembelian', 'Purchase': 'Pembelian',
    'Active Installment Plans': 'Pelan Ansuran Aktif', 'Gold Tier': 'Peringkat Gold',
    'Status · keeps tier': 'Status · kekalkan peringkat', 'View-only · Cashier': 'Lihat sahaja · Juruwang',
    'Gold Purchased · by grade': 'Emas Dibeli · mengikut gred', 'Gold value': 'Nilai Emas',

    /* ---- outlet / customers / list ---- */
    'All categories': 'Semua Kategori', 'All installments': 'Semua Ansuran', 'All members': 'Semua Ahli',
    'All referrals': 'Semua Rujukan', 'All status': 'Semua Status', 'All years': 'Semua Tahun',
    'all-time': 'sepanjang masa', 'Actions': 'Tindakan', 'Campaign': 'Kempen', 'Pending': 'Menunggu',
    'No purchases': 'Tiada pembelian', 'Has BNPL plan': 'Ada pelan BNPL', 'Yesterday': 'Semalam',
    'Company settings': 'Tetapan Syarikat', 'Dashboard is restricted for your role': 'Papan Pemuka dihadkan untuk peranan anda',
    'Signing you in…': 'Sedang log masuk…', 'Search members, plans, vouchers, outlets…': 'Cari ahli, pelan, baucar, cawangan…',
    'Cashier · Mydin Bukit Mertajam': 'Juruwang · Mydin Bukit Mertajam',
    'members here': 'ahli di sini', 'Active plans': 'Pelan Aktif', 'captured in ledger': 'direkod dalam lejar',
    'BNPL plans originated at this outlet.': 'Pelan BNPL berasal dari cawangan ini.',
    'Members whose home outlet is Mydin Bukit Mertajam.': 'Ahli yang cawangan asalnya Mydin Bukit Mertajam.',
    'MBM · Penang · hypermarket': 'MBM · Penang · pasar raya besar',
    'Mydin Bukit Mertajam · cashier: counter': 'Mydin Bukit Mertajam · juruwang: kaunter',

    /* ---- jewellery categories (standalone labels — SKU names "X Emas #" are left as data) ---- */
    'Rings': 'Cincin', 'Bangle': 'Gelang', 'Bangles': 'Gelang', 'Bracelets': 'Gelang Tangan',
    'Necklaces': 'Rantai Leher', 'Earrings': 'Subang', 'Pendants': 'Loket', 'Anklets': 'Gelang Kaki',
    'Gold Bar': 'Jongkong Emas', 'Gold Bars': 'Jongkong Emas', 'Gold Bars · Investment': 'Jongkong Emas · Pelaburan',
    'Silver Bar': 'Jongkong Perak', 'Silver Bars': 'Jongkong Perak', 'Silver Bars · Investment': 'Jongkong Perak · Pelaburan',
    'Gold bar / bullion': 'Jongkong emas / bulion',

    /* ---- new sale / purchase modal ---- */
    'Existing member': 'Ahli sedia ada', 'Cash': 'Tunai', 'Credit Card': 'Kad Kredit', 'Debit Card': 'Kad Debit',
    'Other': 'Lain-lain', 'BNPL / Installment': 'BNPL / Ansuran', 'No voucher applied.': 'Tiada baucar digunakan.',
    'One voucher per transaction': 'Satu baucar setiap transaksi', 'not voucher-eligible': 'tidak layak baucar',
    'Workmanship (upah)': 'Upah', 'Upah (workmanship) earns points but is': 'Upah memperoleh mata tetapi',
    'as the payment method to split this into monthly payments.': 'sebagai kaedah pembayaran untuk membahagikannya kepada bayaran bulanan.',
    'Plan': 'Pelan', 'not enrolled': 'belum daftar',

    /* ---- tiers & earn rules ---- */
    'Earn Rules · Points Accrual': 'Peraturan Mata · Pengumpulan Mata',
    'Points Accrual Matrix · By Gold Grade': 'Matriks Pengumpulan Mata · Mengikut Gred Emas',
    'Purchase · Others': 'Pembelian · Lain-lain', 'Basis': 'Asas', 'Rule': 'Peraturan', 'Note': 'Nota',
    'Qualifies': 'Layak', 'Premium': 'Premium', 'Seasonal': 'Bermusim', 'Early access': 'Akses awal',
    'Early Access': 'Akses Awal', 'VIP events': 'Acara VIP', 'Welcome': 'Selamat Datang',
    'Welcome reward': 'Ganjaran Selamat Datang', 'Birthday': 'Hari Lahir', 'Birthday bonus': 'Bonus Hari Lahir',
    'Birthday reward': 'Ganjaran Hari Lahir', 'Birthday reward · redeemed': 'Ganjaran Hari Lahir · ditebus',
    'Birthday gift': 'Hadiah Hari Lahir', 'Successful referral': 'Rujukan berjaya', 'on sign-up': 'semasa pendaftaran',
    'from date of issue': 'dari tarikh terbit', 'one-time / year': 'sekali / tahun', 'no limit': 'tiada had',
    'per referral · no limit': 'setiap rujukan · tiada had', 'Flat by weight': 'Tetap mengikut berat',
    'paid after friend’s first qualifying buy': 'dibayar selepas pembelian layak pertama rakan',
    'Auto-issued on DOB · contracted trigger': 'Terbit auto pada Tarikh Lahir · pencetus kontrak',
    'Customer Referral Programme': 'Program Rujukan Pelanggan', 'Voucher validity': 'Kesahihan baucar',

    /* ---- vouchers ---- */
    'ACTIVE': 'AKTIF', 'USED': 'TELAH GUNA', 'EXPIRED': 'LUPUT', 'LOCKED': 'TERKUNCI',
    'Voucher': 'Baucar', 'VOUCHER': 'BAUCAR', 'Voucher Pool': 'Kumpulan Baucar', 'Voucher Stats': 'Statistik Baucar',
    'Voucher credit earned': 'Kredit baucar diperoleh', 'Voucher expiring soon': 'Baucar akan luput tidak lama lagi',
    'Vouchers · per week': 'Baucar · setiap minggu', 'Recent Redemptions': 'Tebusan Terkini',
    'Redemption Trend': 'Trend Tebusan', 'Redemption rules': 'Peraturan tebusan', 'Redeemed / Issued': 'Ditebus / Diterbitkan',
    'Issued': 'Diterbitkan', 'Policy': 'Dasar', 'When': 'Bila', 'In store': 'Di kedai', 'GIFT': 'HADIAH',
    'Applied at checkout': 'Digunakan semasa pembayaran', 'Member presents': 'Ahli menunjukkan',
    'Cashier enters it': 'Juruwang memasukkannya', 'the voucher QR or code from their app': 'QR atau kod baucar dari aplikasi mereka',
    'in New Sale → Voucher (scan or type)': 'dalam Jualan Baharu → Baucar (imbas atau taip)',
    'First-time member sign-up gift': 'Hadiah pendaftaran ahli kali pertama',
    'Chinese New Year promo': 'Promosi Tahun Baharu Cina', 'Gold tier-maintenance offer': 'Tawaran kekalkan Peringkat Gold',
    'Aidiladha gift purchase': 'Pembelian hadiah Aidiladha', 'Warisan Malaya purchase': 'Pembelian Warisan Malaya',
    'Pesona Tiga Collection': 'Koleksi Pesona Tiga', 'VIP Preview': 'Pratonton VIP', 'Birthday Special': 'Istimewa Hari Lahir',
    'Birthday gift · redeemed': 'Hadiah Hari Lahir · ditebus', 'Merdeka Charms · lapsed': 'Merdeka Charms · tamat tempoh',
    'Only HQ Admin can issue or void vouchers': 'Hanya Admin HQ boleh terbit atau batalkan baucar',
    'Cannot be exchanged for cash · non-transferable': 'Tidak boleh ditukar dengan tunai · tidak boleh dipindah milik',
    'Not valid on workmanship (upah)': 'Tidak sah untuk upah',
    'Applies to BNPL / installment purchases too': 'Turut terpakai untuk pembelian BNPL / ansuran',
    'one per transaction, before any BNPL split': 'satu setiap transaksi, sebelum sebarang pecahan BNPL',
    'Points Liability': 'Liabiliti Mata',

    /* ---- referrals ---- */
    'Referral Ledger': 'Lejar Rujukan', 'Total Referrals': 'Jumlah Rujukan', 'Ref ID': 'ID Rujukan',
    'Conversion': 'Penukaran', 'Qualified': 'Layak', 'Qualified · reward due': 'Layak · ganjaran tertunggak',
    'Reward Due': 'Ganjaran Tertunggak', 'Reward Issued': 'Ganjaran Diterbitkan', 'HQ approval': 'Kelulusan HQ',
    'Awaiting HQ Approval': 'Menunggu Kelulusan HQ', 'held as voucher': 'disimpan sebagai baucar',
    'signed up → active': 'mendaftar → aktif', 'Rate card': 'Kad Kadar',
    /* referral programme dialog + voucher-only / how-to-redeem messaging */
    'Referral programme': 'Program Rujukan', 'Referral rate card': 'Kad Kadar Rujukan',
    'Jewellery reward': 'Ganjaran barang kemas', '916 jewellery · no cap': 'barang kemas 916 · tiada had',
    'Gold bar / bullion': 'Jongkong emas / bulion', 'Flat rebate per weight': 'Rebat rata ikut berat',
    'see the referral rate card': 'lihat kad kadar rujukan', 'Qualifies': 'Kelayakan',
    "Referred friend's 1st purchase": 'Pembelian pertama rakan dirujuk', 'Reward form': 'Bentuk ganjaran',
    'In-store voucher only': 'Baucar dalam kedai sahaja', 'cannot be exchanged for cash': 'tidak boleh ditukar dengan tunai',
    'How members redeem': 'Cara ahli menebus', 'At the till, next purchase': 'Di kaunter, pembelian seterusnya',
    'Rewards ▸ voucher QR · one per transaction': 'Ganjaran ▸ QR baucar · satu setiap transaksi',
    'Auto-approval': 'Kelulusan automatik', 'from issue': 'dari tarikh terbit',
    'Codes': 'Kod', 'One code per member': 'Satu kod setiap ahli',
    'voucher only · no cash': 'baucar sahaja · tiada tunai',
    'Reference only — programme rules are configured by Goldfinch HQ. Referral rewards are voucher-only and cannot be exchanged for cash. Goldfinch Group Berhad reserves the right to amend the terms and conditions without prior notice.': 'Rujukan sahaja — peraturan program ditetapkan oleh HQ Goldfinch. Ganjaran rujukan adalah baucar sahaja dan tidak boleh ditukar dengan tunai. Goldfinch Group Berhad berhak meminda terma dan syarat tanpa notis terlebih dahulu.',

    /* ---- search placeholders / titles / aria-labels / helper text ---- */
    'Key in a new sale': 'Kunci masuk jualan baharu', 'Open invoice': 'Buka invois',
    'Rows per page': 'Baris setiap halaman', 'Filter purchases by year': 'Tapis pembelian mengikut tahun',
    'Signing you in…': 'Sedang log masuk…', 'View rate card': 'Lihat kad kadar', 'Design line': 'Baris reka bentuk',
    'Start typing — members, invoices, plans, design codes, outlets, vouchers, referrals.': 'Mula menaip — ahli, invois, pelan, kod reka bentuk, cawangan, baucar, rujukan.',
    'Scan card, or type phone / IC / member ID…': 'Imbas kad, atau taip telefon / IC / ID ahli…',
    "Scan the voucher QR from the member's phone": 'Imbas QR baucar dari telefon ahli',
    'Search customer, plan ID, invoice, item, or member ID…': 'Cari pelanggan, ID pelan, invois, item, atau ID ahli…',
    'Search material…': 'Cari bahan…', 'Search outlet…': 'Cari cawangan…',
    'Search name, phone, member ID, or IC…': 'Cari nama, telefon, ID ahli, atau IC…',
    'Search referrer or referee…': 'Cari perujuk atau dirujuk…',
    'Search this outlet’s invoices…': 'Cari invois cawangan ini…',
    'Search this outlet’s members…': 'Cari ahli cawangan ini…',
    'Search this outlet’s plans…': 'Cari pelan cawangan ini…',
    'Every invoice rung up at this outlet — open any one for the full breakdown.': 'Setiap invois yang direkod di cawangan ini — buka mana-mana untuk perincian penuh.',
    'Higher-purity gold earns fewer points per RM (higher unit value). Same for every tier.': 'Emas lebih tulen memperoleh mata lebih sedikit setiap RM (nilai seunit lebih tinggi). Sama untuk setiap peringkat.',
    'Members earn a gold-weight reward for every friend they bring in — no cap.': 'Ahli memperoleh ganjaran ikut berat emas bagi setiap rakan yang dibawa masuk — tiada had.',
    'Points calculated on the total bill including workmanship (upah).': 'Mata dikira atas jumlah bil termasuk upah.',
    'Points earned by gold grade on the total bill including workmanship — same rate for every tier.': 'Mata diperoleh mengikut gred emas atas jumlah bil termasuk upah — kadar sama untuk setiap peringkat.',
    'Estimated from plan term and start date. Goldfinch is paid in full at point of sale and does not receive repayment data from the provider.': 'Dianggarkan daripada tempoh pelan dan tarikh mula. Goldfinch dibayar penuh pada masa jualan dan tidak menerima data bayaran balik daripada pembekal.',
    'Estimated from plan term and start date. Goldfinch is paid in full at point of sale; it does not receive repayment data from the provider.': 'Dianggarkan daripada tempoh pelan dan tarikh mula. Goldfinch dibayar penuh pada masa jualan; ia tidak menerima data bayaran balik daripada pembekal.',

    /* ---- reports / atome / BNPL ---- */
    'Adoption': 'Penggunaan', 'Avg purchase': 'Purata Pembelian', 'Combined': 'Gabungan', 'Custom': 'Tersuai',
    'Elapsed': 'Berlalu', 'Final month': 'Bulan akhir', 'New Plans': 'Pelan Baharu', 'Next scheduled': 'Dijadualkan seterusnya',
    'Others': 'Lain-lain', 'Plans': 'Pelan', 'PLANS': 'PELAN', 'Progress': 'Kemajuan', 'Provider': 'Pembekal',
    'Scheduled': 'Dijadualkan', 'Sales value': 'Nilai jualan', 'SALES VALUE': 'NILAI JUALAN',
    'AVG SALE': 'PURATA JUALAN', 'AVG BNPL SALE': 'PURATA JUALAN BNPL', 'BNPL SALES VALUE': 'NILAI JUALAN BNPL',
    'BNPL SHARE': 'BAHAGIAN BNPL', 'PLANS ON RECORD': 'PELAN DIREKODKAN', 'PLANS STARTED': 'PELAN DIMULAKAN',
    'Plan ID': 'ID Pelan', 'Plan value': 'Nilai pelan', 'Per plan': 'Setiap pelan', 'Plans by Provider': 'Pelan mengikut Pembekal',
    'Plans · Boost & Aeon Credit': 'Pelan · Boost & Aeon Credit', 'Share of all plans': 'Bahagian semua pelan',
    'of gross sales': 'daripada jualan kasar', 'This month': 'Bulan ini', 'This wk': 'Mgu ini',
    'BNPL installment provider': 'Pembekal ansuran BNPL', 'Revenue recognised via BNPL': 'Hasil diiktiraf melalui BNPL',
    'Recognised via Atome': 'Diiktiraf melalui Atome', 'Recognised via Grab': 'Diiktiraf melalui Grab',
    'Recognised via Shopee': 'Diiktiraf melalui Shopee', 'Monthly BNPL sales value recognised (RM)': 'Nilai jualan BNPL bulanan diiktiraf (RM)',
    'Tracked via CRM entry · no live provider API': 'Dijejak melalui kemasukan CRM · tiada API pembekal langsung',

    /* ---- design page ---- */
    'Design code not found.': 'Kod reka bentuk tidak ditemui.',

    /* ---- notifications / search modal ---- */
    'Search Goldfinch': 'Cari Goldfinch', 'April report ready': 'Laporan April sedia',
    'Member birthday': 'Hari lahir ahli', 'Payment schedule courtesy reminder': 'Peringatan mesra jadual pembayaran',
    'Monthly sales & tier report generated': 'Laporan jualan & peringkat bulanan dijana',
    'Every transaction · grams per gold grade · linked invoices': 'Setiap transaksi · gram mengikut gred emas · invois berkaitan',
    'Voucher credit earned ': 'Kredit baucar diperoleh',

    /* ---- misc long copy ---- */
    '— Elapsed': '— Berlalu', '· choose': '· pilih', '· keyed': '· kunci masuk',
    '· scan or type a code · one per transaction': '· imbas atau taip kod · satu setiap transaksi',
    '(sticky · redemption-safe)': '(kekal · selamat untuk tebus)', 'in-store · Hafiz Rahman': 'di kedai · Hafiz Rahman',
    'Mother’s Day promo · message delivered + read.': 'Promosi Hari Ibu · mesej dihantar + dibaca.',
    'Mother\'s Day promo · message delivered + read.': 'Promosi Hari Ibu · mesej dihantar + dibaca.',
    'WhatsApp · Auto': 'WhatsApp · Auto',

    /* ---- small / status words ---- */
    'Today': 'Hari Ini', 'Walk-in': 'Tanpa Ahli', 'All Tiers': 'Semua Peringkat (Tier)', 'Reference only': 'Rujukan sahaja',
    'active': 'aktif', 'paused': 'dijeda', 'expired': 'luput', 'locked': 'terkunci',
    'System': 'Sistem'
  };

  /* translate the free-text tail of a voucher label ("· Welcome", "· exp # months from join" …)
     while leaving campaign/season/code tokens (CNY, Hari Raya, Aidiladha, Pesona Tiga, WELCOME30…). */
  function vtail(t) {
    if (!t) return t;
    t = t.replace(/Welcome/g, 'Selamat Datang');
    t = t.replace(/Win-back/g, 'Tarik Semula');
    t = t.replace(/Birthday/g, 'Hari Lahir');
    t = t.replace(/([\d,]+) months from join/g, '$1 bulan dari tarikh sertai');
    t = t.replace(/\bexp\b/g, 'luput');
    return t;
  }

  /* PATTERN rules — ordered specific → generic; first whole-string match wins. */
  var MP = [
    /* voucher discount lines (data-preserving) */
    [/^(\d+\s+\w+\s+\d+)\s+·\s+(RM\s*[\d,]+(?:\.\d+)?)\s+OFF(.*)$/, function (m, d, money, t) { return d + ' · ' + money + ' POTONGAN' + vtail(t); }],
    [/^(RM\s*[\d,]+(?:\.\d+)?)\s+OFF(.*)$/, function (m, money, t) { return money + ' POTONGAN' + vtail(t); }],
    [/^(RM\s*[\d,]+(?:\.\d+)?) purchase = ([\d,]+(?:\.\d+)?) points$/, 'Pembelian $1 = $2 mata'],
    [/^(RM\s*[\d,]+(?:\.\d+)?) spent$/, '$1 dibelanja'],
    [/^(RM\s*[\d,]+(?:\.\d+)?) \/ (g|gram) referred$/, '$1 / $2 dirujuk'],

    /* notifications with a leading name (kept) */
    [/^(.+) · ([\d.,]+)-pt bonus queued$/, '$1 · bonus $2-mata dalam giliran'],
    [/^(.+) (Shopee PayLater|GrabPayLater|Atome|Boost PayFlex|Aeon Credit) schedule$/, '$1 jadual $2'],
    [/^(Atome|GrabPayLater|Shopee PayLater) · BNPL Sales · ([\d.,]+) months$/, '$1 · Jualan BNPL · $2 bulan'],
    [/^Provider data last synced (.+)$/, 'Data pembekal disegerak kali akhir $1'],
    [/^Across ([\d.,]+) outlets · auto-welcome sent$/, 'Di $1 cawangan · ucapan selamat datang auto dihantar'],
    [/^([\d.,]+) new members this week$/, '$1 ahli baharu minggu ini'],
    [/^([\d.,]+) new plans · last ([\d.,]+) days$/, '$1 pelan baharu · $2 hari lepas'],
    [/^(GF-[\d-]+) · ([\d,]+(?:\.\d+)?) pts · total spend (RM\s*[\d,]+(?:\.\d+)?)$/, '$1 · $2 mata · jumlah belanja $3'],
    [/^([A-Z][a-z]+) report ready$/, 'Laporan $1 sedia'],

    /* count-with-label */
    [/^Customers · ([\d.,]+)$/, 'Pelanggan · $1'],
    [/^Sales records · ([\d.,]+)$/, 'Rekod Jualan · $1'],
    [/^Installment plans · ([\d.,]+)$/, 'Pelan Ansuran · $1'],
    [/^Line items · ([\d.,]+)$/, 'Item baris · $1'],
    [/^members · ([\d.,]+%?)$/, 'ahli · $1'],
    [/^Inbox · ([\d.,]+) updates$/, 'Peti Masuk · $1 kemas kini'],
    [/^Mydin · ([\d.,]+) members on file$/, 'Mydin · $1 ahli berdaftar'],
    [/^Showing all ([\d.,]+) vouchers$/, 'Menunjukkan semua $1 baucar'],
    [/^Within ([\d.,]+) days · ([\d.,]+) expiring$/, 'Dalam $1 hari · $2 akan luput'],
    [/^([\d.,]+) purchases · page ([\d.,]+) of ([\d.,]+)$/, '$1 pembelian · halaman $2 daripada $3'],

    /* tier / maintenance */
    [/^Keep Gold tier · rolling ([\d.,]+) months$/, 'Kekalkan Peringkat Gold · $1 bulan berturut'],
    [/^Maintain · ([\d.,]+)mo$/, 'Kekalkan · $1bln'],
    [/^Dormant \(([\d.,]+)mo inactive\)$/, 'Tidak Aktif ($1bln tidak aktif)'],
    [/^Min\. purchase (RM\s*[\d,]+(?:\.\d+)?) \/ ([\d,]+) mo [—-] (met|not met)( · RM\s*[\d,]+(?:\.\d+)?)?$/, function (m, money, mo, state, tail) { return 'Pembelian min. ' + money + ' / ' + mo + ' bln — ' + (state === 'met' ? 'dipenuhi' : 'belum dipenuhi') + (tail || ''); }],
    [/^Expiring Soon · ([\d.,]+)d$/, 'Akan Luput · $1h'],
    [/^Top Performing · ([\d.,]+)d$/, 'Prestasi Terbaik · $1h'],
    [/^NEW PLANS · ([\d.,]+)d$/, 'PELAN BARU · $1h'],
    [/^TIER STRUCTURE · ([\d.,]+) MEMBERS$/, 'STRUKTUR PERINGKAT (TIER) · $1 AHLI'],

    /* interaction timeline */
    [/^Birthday bonus · ([\d.,]+) pts issued\.$/, 'Bonus Hari Lahir · $1 mata diberikan.'],
    [/^Gold achieved · ([\d.,]+) status pts$/, 'Gold dicapai · $1 mata status'],
    [/^Points redeemed · (RM\s*[\d,]+(?:\.\d+)?) voucher$/, 'Mata ditebus · baucar $1'],
    [/^Voucher (.+) redeemed · (RM\s*[\d,]+(?:\.\d+)?) off\.$/, 'Baucar $1 ditebus · $2 potongan.'],
    [/^Loket Pesona Tiga · (RM\s*[\d,]+(?:\.\d+)?) · paid CC\.$/, 'Loket Pesona Tiga · $1 · bayar CC.'],
    [/^Merdeka Charms · ([\d.,]+) days early$/, 'Merdeka Charms · $1 hari awal'],
    [/^Rantai ([\d.,]+)\+ purchases$/, 'Rantai $1+ pembelian'],

    /* bonus points */
    [/^([\d.,]+) Bonus Pts · Birthday$/, '$1 Mata Bonus · Hari Lahir'],
    [/^([\d.,]+) Bonus Points · (.+)$/, '$1 Mata Bonus · $2'],
    [/^([\d.,]+) Bonus Pts · (.+)$/, '$1 Mata Bonus · $2'],
    [/^([\d.,]+) Bonus Points$/, '$1 Mata Bonus'],
    [/^([\d.,]+) Bonus Pts$/, '$1 Mata Bonus'],
    [/^([\d.,]+) unredeemed pts × (RM\s*[\d,]+(?:\.\d+)?)$/, '$1 mata belum tebus × $2'],
    [/^Earns ~([\d.,]+) pts$/, 'Memperoleh ~$1 mata'],

    /* purchase-by-grade lines */
    [/^Purchase · ([\d.,]+) Pure Gold$/, 'Pembelian · $1 Emas Tulen'],
    [/^Purchase · ([\d.,]+) Gold$/, 'Pembelian · $1 Emas'],

    /* elapsed */
    [/^([\d.,]+) of ([\d.,]+) elapsed$/, '$1 daripada $2 berlalu'],
    [/^([\d.,]+) \/ ([\d.,]+) elapsed$/, '$1 / $2 berlalu'],
    [/^\/ ([\d.,]+) elapsed \(est\.\)$/, '/ $1 berlalu (anggaran)'],
    [/^([\d.,]+) \/ ([\d.,]+) etc · RM([\d.,]+) = ([\d.,]+) points$/, '$1 / $2 dll · RM$3 = $4 mata'],
    [/^Others · ([\d.,]+) \/ ([\d.,]+)$/, 'Lain-lain · $1 / $2'],

    /* VIP preview + voucher grants */
    [/^VIP Preview · (.+)$/, 'Pratonton VIP · $1'],
    [/^\+ (RM\s*[\d,]+(?:\.\d+)?) voucher · valid ([\d,]+) months$/, '+ Baucar $1 · sah $2 bulan'],
    [/^([\d.,]+) over (RM\s*[\d,]+(?:\.\d+)?)$/, '$1 melebihi $2'],

    /* active variants */
    [/^([\d.,]+) active · all providers$/, '$1 aktif · semua pembekal'],
    [/^([\d.,]+) active plans$/, '$1 pelan aktif'],
    [/^· ([\d.,]+) active$/, '· $1 aktif'],
    [/^([\d.,]+) active$/, '$1 aktif'],

    /* gold grade descriptors */
    [/^([\d.,]+) Pure Gold$/, '$1 Emas Tulen'],
    [/^([\d.,]+) Pure$/, '$1 Tulen'],
    [/^([\d.,]+) Gold$/, '$1 Emas'],
    [/^([\d.,]+) Jewellery$/, '$1 Barang Kemas'],

    /* schedules / durations */
    [/^([\d.,]+)-month · via (.+)$/, '$1 bulan · melalui $2'],
    [/^([\d.,]+)-month schedule$/, 'jadual $1 bulan'],
    [/^([\d.,]+) months from join$/, '$1 bulan dari tarikh sertai'],

    /* short numeric fragments */
    [/^([\d.,]+) status pts$/, '$1 mata status'],
    [/^([\d.,]+) qualified$/, '$1 layak'],
    [/^([\d.,]+) vouchers$/, '$1 baucar'],
    [/^([\d.,]+) total$/, '$1 jumlah'],
    [/^([\d.,]+) mo ago$/, '$1 bln lalu'],
    [/^([\d.,]+) wks ago$/, '$1 mgu lalu'],
    [/^([\d.,]+)d left$/, '$1 hari lagi'],
    [/^([\d.,]+)-day$/, '$1 hari'],
    [/^([\d.,]+)(?:st|nd|rd|th) purchase$/, 'pembelian ke-$1'],
    [/^▲ ([\d.,]+) this week$/, '▲ $1 minggu ini'],
    [/^([\d.,]+) months$/, '$1 bulan'],

    /* birthday reward (RM 150 in vouchers) composites */
    [/^Birthday reward · (\d+) of (\d+) \(RM ([\d,]+) total\)$/, 'Ganjaran Hari Lahir · $1 daripada $2 (RM $3 jumlah)'],
    [/^([\d,]+) × RM ([\d,]+) vouchers \(RM ([\d,]+)\) · auto-issued on DOB$/, '$1 × baucar RM $2 (RM $3) · terbit auto pada Hari Lahir'],
    [/^Birthday reward · RM ([\d,]+) in vouchers issued \((\d+) × RM ([\d,]+)\)\.$/, 'Ganjaran Hari Lahir · RM $1 dalam baucar diterbitkan ($2 × RM $3).'],
    [/^RM ([\d,]+) in vouchers \((\d+) × RM ([\d,]+)\) · on DOB$/, 'RM $1 dalam baucar ($2 × RM $3) · pada Hari Lahir'],

    /* New-Sale item-row aria-labels + plan month + tier-helper composites */
    [/^Category · item (\d+)$/, 'Kategori · item $1'],
    [/^Grade · item (\d+)$/, 'Gred · item $1'],
    [/^Grams · item (\d+)$/, 'Gram · item $1'],
    [/^Gold value \(RM\) · item (\d+)$/, 'Nilai emas (RM) · item $1'],
    [/^Other charges \(RM\) · item (\d+)$/, 'Caj lain (RM) · item $1'],
    [/^Workmanship \/ upah \(RM\) · item (\d+)$/, 'Upah (RM) · item $1'],
    [/^Design line · item (\d+)$/, 'Baris reka bentuk · item $1'],
    [/^Month (\d+)$/, 'Bulan $1'],
    [/^Points are earned by gold grade \(([\d.]+) \/ ([\d.]+) \/ others\) at the same rate for every tier\. Tiers differ by perks and are maintained by a minimum (\d+)-month spend\.$/,
     'Mata diperoleh mengikut gred emas ($1 / $2 / lain-lain) pada kadar yang sama untuk setiap peringkat. Peringkat berbeza mengikut faedah dan dikekalkan dengan perbelanjaan minimum $3 bulan.'],
    [/^No cap · paid after friend’s first qualifying purchase · voucher valid (\d+) months$/,
     'Tiada had · dibayar selepas pembelian layak pertama rakan · baucar sah $1 bulan'],

    /* referral programme composites (voucher-only / approval / redeem) */
    [/^≤ RM ([\d,]+) instant$/, '≤ RM $1 segera'],
    [/^> RM ([\d,]+) → HQ approval \((.+) working days\)$/, '> RM $1 → kelulusan HQ ($2 hari bekerja)'],
    [/^([\d–\-]+) working days$/, '$1 hari bekerja'],
    [/^Reward is issued as an in-store voucher only — it cannot be exchanged for cash\. The member redeems it at the till on their next purchase \(Rewards ▸ voucher QR, one per transaction\)\. Rewards ≤ RM ([\d,]+) auto-credit; above that they need HQ approval \((.+) working days\)\. One referral code per member\.$/,
     'Ganjaran diberi sebagai baucar dalam kedai sahaja — tidak boleh ditukar dengan tunai. Ahli menebusnya di kaunter pada pembelian seterusnya (Ganjaran ▸ QR baucar, satu setiap transaksi). Ganjaran ≤ RM $1 auto-kredit; melebihi itu perlukan kelulusan HQ ($2 hari bekerja). Satu kod rujukan setiap ahli.'],

    /* generic tails (kept data before/after) */
    [/^(.+) · started (.+)$/, '$1 · mula $2'],
    [/^(.+) · exp (.+)$/, function (m, a, b) { return a + ' · luput ' + b; }],
    [/^(.+) \+([\d.,]+) more$/, '$1 +$2 lagi'],
    [/^Redeemed on (.+)$/, 'Ditebus pada $1'],
    [/^(v[\d.]+) · POWERED BY ZAC$/, '$1 · POWERED BY ZAC']
  ];

  function msPattern(key) {
    for (var p = 0; p < MP.length; p++) {
      if (MP[p][0].test(key)) return key.replace(MP[p][0], MP[p][1]);
    }
    return null;
  }

  /* ---- date localisation (day + month names) ----
     Applied to every node as a final pass. Day abbreviations are safe to swap globally.
     Month names are swapped ONLY in a clear date context (adjacent to a day-number, a
     4-digit year, or a comma) so a member/product name can never be mistaken for a month. */
  var DAY_ABBR = { Mon: 'Isn', Tue: 'Sel', Wed: 'Rab', Thu: 'Kha', Fri: 'Jum', Sat: 'Sab', Sun: 'Ahd' };
  var DAY_FULL = { Monday: 'Isnin', Tuesday: 'Selasa', Wednesday: 'Rabu', Thursday: 'Khamis', Friday: 'Jumaat', Saturday: 'Sabtu', Sunday: 'Ahad' };
  var MON_ABBR = { Jan: 'Jan', Feb: 'Feb', Mar: 'Mac', Apr: 'Apr', May: 'Mei', Jun: 'Jun', Jul: 'Jul', Aug: 'Ogo', Sep: 'Sep', Oct: 'Okt', Nov: 'Nov', Dec: 'Dis' };
  var MON_FULL = { January: 'Januari', February: 'Februari', March: 'Mac', April: 'April', May: 'Mei', June: 'Jun', July: 'Julai', August: 'Ogos', September: 'September', October: 'Oktober', November: 'November', December: 'Disember' };
  var RE_MON_ABBR = 'Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec';
  var RE_MON_FULL = 'January|February|March|April|May|June|July|August|September|October|November|December';
  function msDate(s) {
    if (!s || !/\d/.test(s)) return s;   // dates always carry a digit; names don't
    s = s.replace(/\b(Mon|Tue|Wed|Thu|Fri|Sat|Sun)\b/g, function (m) { return DAY_ABBR[m] || m; });
    s = s.replace(/\b(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)\b/g, function (m) { return DAY_FULL[m] || m; });
    // month only when clearly a date: "15 May" / "May 2026" / "May,"
    s = s.replace(new RegExp('(\\d{1,2})\\s+(' + RE_MON_FULL + '|' + RE_MON_ABBR + ')\\b', 'g'), function (_m, d, mo) { return d + ' ' + (MON_FULL[mo] || MON_ABBR[mo] || mo); });
    s = s.replace(new RegExp('\\b(' + RE_MON_FULL + '|' + RE_MON_ABBR + ')\\s+(\\d{4})', 'g'), function (_m, mo, y) { return (MON_FULL[mo] || MON_ABBR[mo] || mo) + ' ' + y; });
    s = s.replace(new RegExp('\\b(' + RE_MON_FULL + '|' + RE_MON_ABBR + ')(,)', 'g'), function (_m, mo, c) { return (MON_FULL[mo] || MON_ABBR[mo] || mo) + c; });
    return s;
  }
  // A node that is EXACTLY one month/day token (chart axis labels, split date nodes like
  // `Apr <span>2026</span>`) — safe to translate whole, since a real name is never a lone month.
  var LONE_TOKEN = {};
  (function () {
    var maps = [DAY_ABBR, DAY_FULL, MON_ABBR, MON_FULL];
    for (var k = 0; k < maps.length; k++) for (var t in maps[k]) if (maps[k].hasOwnProperty(t)) LONE_TOKEN[t] = maps[k][t];
  })();
  // Resolve one string through lone-token → dict → pattern → date pass. Returns final string (or input).
  function msResolve(key) {
    if (LONE_TOKEN.hasOwnProperty(key)) return LONE_TOKEN[key];
    var out;
    if (MS.hasOwnProperty(key)) out = MS[key];
    else { var mapped = msPattern(key); out = (mapped !== null) ? mapped : key; }
    return msDate(out);
  }
  if (typeof window !== 'undefined') window.msResolve = msResolve;

  var G = (typeof window !== 'undefined') ? window : this;
  try { G.GF_LANG = localStorage.getItem('gf_lang') || 'en'; } catch (e) { G.GF_LANG = 'en'; }
  G.GF_MS = MS;
  G.GF_MP = MP;
  G.gfSetLang = function (l) { G.GF_LANG = l; try { localStorage.setItem('gf_lang', l); } catch (e) {} };

  // Reversibility: the FIRST time we translate a node we stash its English original, keyed by the
  // node itself. Switching back to English restores it — so a static element (topbar avatar menu,
  // etc.) that was localised to BM doesn't get stuck in Malay after the cashier picks English again.
  var hasWM = (typeof WeakMap !== 'undefined');
  var ORIG = hasWM ? new WeakMap() : null;        // text node  -> original English nodeValue
  var ORIG_ATTR = hasWM ? new WeakMap() : null;   // element    -> { attrName: original English value }
  var didTranslate = false;                        // becomes true once anything was localised to BM

  G.localizeDOM = function (root) {
    if (!root || typeof document === 'undefined') return;
    var ms = (G.GF_LANG === 'ms');
    // English + nothing was ever translated ⇒ nothing to restore ⇒ skip the walk entirely (HQ path).
    if (!ms && !didTranslate) return;
    try {
      var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
      var node, nodes = [];
      while ((node = walker.nextNode())) nodes.push(node);
      for (var i = 0; i < nodes.length; i++) {
        var n = nodes[i];
        // English baseline = the stored original if we've translated this node before, else current.
        var baseline = (ORIG && ORIG.has(n)) ? ORIG.get(n) : n.nodeValue;
        var key = baseline.trim();
        if (!key) continue;
        if (ms) {
          var out = msResolve(key);
          if (out !== key) {
            // Keep the DATABASE value English: a translated <option> with no explicit value would
            // make select.value return the Malay text. Pin an English value once so the form / filter
            // still reads "Rings", "Cash", etc. while the shown word is Malay.
            var po = n.parentNode;
            if (po && po.tagName === 'OPTION' && !po.hasAttribute('value')) po.setAttribute('value', key);
            if (ORIG && !ORIG.has(n)) ORIG.set(n, n.nodeValue);   // stash English once
            var target = baseline.replace(key, function () { return out; });
            if (n.nodeValue !== target) { n.nodeValue = target; didTranslate = true; }
          }
        } else if (ORIG && ORIG.has(n)) {
          var orig = ORIG.get(n);                                  // restore English
          if (n.nodeValue !== orig) n.nodeValue = orig;
        }
      }
      var attrs = ['placeholder', 'title', 'aria-label'];
      for (var a = 0; a < attrs.length; a++) {
        var els = root.querySelectorAll('[' + attrs[a] + ']');
        for (var j = 0; j < els.length; j++) {
          var el = els[j], an = attrs[a];
          var store = ORIG_ATTR && ORIG_ATTR.get(el);
          var base = (store && store.hasOwnProperty(an)) ? store[an] : el.getAttribute(an);
          if (!base) continue;
          var bk = base.trim();
          if (ms) {
            var vout = msResolve(bk);
            if (vout !== bk) {
              if (ORIG_ATTR) { if (!store) { store = {}; ORIG_ATTR.set(el, store); } if (!store.hasOwnProperty(an)) store[an] = el.getAttribute(an); }
              el.setAttribute(an, base.replace(bk, function () { return vout; }));
              didTranslate = true;
            }
          } else if (store && store.hasOwnProperty(an)) {
            if (el.getAttribute(an) !== store[an]) el.setAttribute(an, store[an]);
          }
        }
      }
    } catch (e) {}
  };
})();
