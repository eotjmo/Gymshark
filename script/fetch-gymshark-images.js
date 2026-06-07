/**
 * One-off: map local products to Gymshark CDN images and download locally.
 * Run: node script/fetch-gymshark-images.js
 */
const fs = require('fs');
const path = require('path');
const https = require('https');

const ROOT = path.join(__dirname, '..');
const PRODUCTS_PATH = path.join(ROOT, 'database/products.json');
const MAP_PATH = path.join(ROOT, 'database/gymshark-image-map.json');
const IMAGES_ROOT = path.join(ROOT, 'images/products');

const BANANA_NAMES = new Set([
    'Banana Suit',
    'Banana Suit Deluxe',
    'Banana Suit Pro',
    'Banana Suit Classic',
]);

const MANUAL_MATCH = {
    'Charge T-Shirt': 'Crest T-Shirt',
    'Training Shorts': 'Train 5" Shorts',
    'Cotton Bralette': 'Cotton Blend Racerback Sports Bra',
    'Seamless Thong 3PK': 'Boxer Brief 3PK',
    'Speed T-Shirt': 'Sport T-Shirt',
    'Speed Shorts': 'Running 5" Shorts',
    'Speed Tank': 'Collegiate Tech Tank',
    'Apex Run T-Shirt': 'Sport T-Shirt',
    'Cotton T-Shirt 3PK': 'Crest T-Shirt',
    'Gymshark Shaker': 'Shaker Bottle',
    'Gymshark Cap': 'Sharkhead Cap',
    'Gymshark Backpack': 'Power Backpack',
    'Holdall Bag': 'Everyday Holdall Medium',
    'Gymshark Beanie': 'Deep Knit Beanie',
    'Headband 2PK': 'Diffuse Sweat Headband',
    'Adapt Fleck Seamless Leggings': 'Adapt Fleck x Whitney Leggings',
    'Flex High Waisted Leggings': 'Flex V4 Leggings',
    'Flex Sports Bra': 'Flex V4 Sports Bra',
    'Flex Cycling Shorts': 'Flex V4 Shorts',
    'Everyday Seamless Joggers': 'Everyday Seamless Leggings',
    'Vital Seamless Leggings': 'Vital Seamless 2.0 Leggings',
    'Training Zip Hoodie': 'Power Zip Up Hoodie',
    'Adapt Zip Jacket': 'Lift Seamless Zip Up Jacket',
    'Flex All In One': 'Lift Seamless Strappy All in One',
    'Vital Seamless Unitard': 'Lift Seamless Strappy All in One',
    'Everyday Seamless Bodysuit': 'Soft Sculpt Cap Sleeve All-In-One',
    'Adapt Fleck Seamless Unitard': 'Adapt Fleck Seamless Shorts',
    'Cotton Brief 5PK': 'Boxer Brief 5PK',
    'Training Sports Bra': 'Vital Sports Bra',
    'Trainer Socks 5PK': 'Trainer Socks 3pk',
    'Quarter Socks 3PK': 'Jacquard Quarter Socks 3pk',
    'Graphic Socks 2PK': 'Running Graphic Crew Socks 2pk',
    'Collegiate Tech Shorts': 'Sport Hybrid 6" Shorts',
    'Collegiate Tech Joggers': 'Collegiate Tech Pants',
    'Essential Oversized Joggers': 'Crest Oversized Joggers',
    'Essential Zip Hoodie': 'Power Zip Up Hoodie',
    'Arrival Jacket': 'Arrival Track Jacket',
    'Base Layer Long Sleeve Top': 'Element Baselayer Long Sleeve T-Shirt',
    'Base Layer T-Shirt': 'Element Baselayer T-Shirt',
    'Compression Fit T-Shirt': 'Element Baselayer T-Shirt',
    'Base Layer Tights': 'Element Baselayer Long Sleeve T-Shirt',
    'Cotton Boxer Brief 3PK': 'Boxer Brief 3PK',
    'Training Sports Brief 3PK': 'Sports Tech Boxer 3PK',
    'Seamless Boxer Brief 3PK': 'Boxer Brief 3PK',
    'Gymshark Water Bottle': '2.2L Water Bottle',
    'Mini Duffel Bag': 'Everyday Mini Holdall',
    'Lifting Belt': 'Velcro Weightlifting Belt',
    'Tote Bag': 'Everyday Mini Tote Bag',
    'Knee Sleeves': 'Knee Sleeves 5mm',
};

function loadMap() {
    if (!fs.existsSync(MAP_PATH)) {
        throw new Error(`Missing ${MAP_PATH}. Run image map scrape first.`);
    }
    return JSON.parse(fs.readFileSync(MAP_PATH, 'utf8'));
}

function titleToKey(title) {
    return title.toLowerCase();
}

function scoreName(query, title) {
    const q = query.toLowerCase();
    const t = title.toLowerCase();
    if (q === t) return 1000;
    if (t.includes(q) || q.includes(t)) return 100;
    const words = q.replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter((w) => w.length > 2);
    let s = 0;
    for (const w of words) if (t.includes(w)) s += 10;
    return s;
}

function resolveEntry(name, map, titles) {
    if (BANANA_NAMES.has(name)) return null;

    const manual = MANUAL_MATCH[name];
    if (manual) {
        const key = titleToKey(manual);
        if (map[key]) return { source: manual, ...map[key] };
    }

    const exact = map[titleToKey(name)];
    if (exact) return { source: name, ...exact };

    let best = null;
    let bestScore = 0;
    for (const item of titles) {
        const sc = scoreName(name, item.title);
        if (sc > bestScore) {
            bestScore = sc;
            best = item;
        }
    }
    if (best && bestScore >= 20) return { source: best.title, ...best };
    return null;
}

function extFromUrl(url) {
    const clean = url.split('?')[0];
    const ext = path.extname(clean).toLowerCase();
    return ext || '.jpg';
}

function download(url, dest) {
    return new Promise((resolve, reject) => {
        const file = fs.createWriteStream(dest);
        https
            .get(url, { headers: { 'User-Agent': 'Mozilla/5.0 Chrome/121' } }, (res) => {
                if (res.statusCode && res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
                    file.close();
                    fs.unlinkSync(dest);
                    return download(res.headers.location, dest).then(resolve).catch(reject);
                }
                if (res.statusCode !== 200) {
                    file.close();
                    fs.unlink(dest, () => {});
                    return reject(new Error(`HTTP ${res.statusCode} for ${url}`));
                }
                res.pipe(file);
                file.on('finish', () => file.close(() => resolve(dest)));
            })
            .on('error', (err) => {
                file.close();
                fs.unlink(dest, () => {});
                reject(err);
            });
    });
}

async function ensureProductImages(productId, imageUrls) {
    const mainDir = path.join(IMAGES_ROOT, String(productId), 'mainImage');
    const galleryDir = path.join(IMAGES_ROOT, String(productId), 'gallery');
    fs.mkdirSync(mainDir, { recursive: true });
    fs.mkdirSync(galleryDir, { recursive: true });

    const urls = imageUrls.slice(0, 4);
    const relPaths = [];

    for (let i = 0; i < urls.length; i += 1) {
        const ext = extFromUrl(urls[i]);
        const isMain = i === 0;
        const rel = isMain
            ? `../images/products/${productId}/mainImage/1${ext}`
            : `../images/products/${productId}/gallery/${i}${ext}`;
        const abs = path.join(ROOT, rel.replace('../', ''));
        await download(urls[i], abs);
        if (isMain) relPaths.mainImage = rel;
        else relPaths.gallery = relPaths.gallery || [];
        if (!isMain) relPaths.gallery.push(rel);
    }

    while ((relPaths.gallery || []).length < 3) {
        const fallback = relPaths.gallery?.[0] || relPaths.mainImage;
        relPaths.gallery = relPaths.gallery || [];
        relPaths.gallery.push(fallback);
    }

    return {
        mainImage: relPaths.mainImage,
        gallery: relPaths.gallery.slice(0, 3),
    };
}

async function main() {
    const products = JSON.parse(fs.readFileSync(PRODUCTS_PATH, 'utf8'));
    const map = loadMap();
    const titles = Object.values(map);
    const resolveCache = new Map();
    const pathsCache = new Map();
    const report = { ok: 0, banana: 0, failed: [] };

    for (const product of products) {
        if (BANANA_NAMES.has(product.name)) {
            report.banana += 1;
            continue;
        }

        let entry = resolveCache.get(product.name);
        if (!entry) {
            entry = resolveEntry(product.name, map, titles);
            resolveCache.set(product.name, entry);
        }

        if (!entry || !entry.images?.length) {
            report.failed.push(product.name);
            continue;
        }

        try {
            const cacheKey = entry.source || product.name;
            let paths = pathsCache.get(cacheKey);
            if (!paths) {
                paths = await ensureProductImages(product.id, entry.images);
                pathsCache.set(cacheKey, paths);
            } else {
                const extMain = path.extname(paths.mainImage);
                const mainDir = path.join(IMAGES_ROOT, String(product.id), 'mainImage');
                const galleryDir = path.join(IMAGES_ROOT, String(product.id), 'gallery');
                fs.mkdirSync(mainDir, { recursive: true });
                fs.mkdirSync(galleryDir, { recursive: true });
                const copy = (fromRel, toRel) => {
                    fs.copyFileSync(path.join(ROOT, fromRel.replace('../', '')), path.join(ROOT, toRel.replace('../', '')));
                };
                const mainRel = `../images/products/${product.id}/mainImage/1${extMain}`;
                copy(paths.mainImage, mainRel);
                const gallery = paths.gallery.map((g, idx) => {
                    const ext = path.extname(g);
                    const rel = `../images/products/${product.id}/gallery/${idx + 1}${ext}`;
                    copy(g, rel);
                    return rel;
                });
                paths = { mainImage: mainRel, gallery };
            }
            product.mainImage = paths.mainImage;
            product.gallery = paths.gallery;
            report.ok += 1;
            process.stdout.write(`\rProcessed: ${report.ok}/${products.length - report.banana}`);
        } catch (err) {
            report.failed.push(`${product.name}: ${err.message}`);
        }
    }

    fs.writeFileSync(PRODUCTS_PATH, `${JSON.stringify(products, null, 4)}\n`);
    console.log('\nDone.');
    console.log('Updated:', report.ok, '| Banana kept:', report.banana, '| Failed:', report.failed.length);
    if (report.failed.length) {
        console.log(report.failed.slice(0, 20).join('\n'));
    }
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
