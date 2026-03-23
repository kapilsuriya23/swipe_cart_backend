const mongoose = require('mongoose');
const dotenv   = require('dotenv');
const path     = require('path');

dotenv.config({ path: path.join(__dirname, '../.env') });

const Product = require('../models/Product');

const products = [
  // ── MENS ──────────────────────────────────────────────────────────────────
  {
    name: 'Oversized Black Tee', price: 2499,
    imageUrl: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&q=80',
      'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&q=80',
    ],
    description: 'Premium 100% cotton oversized tee in jet black. Relaxed drop-shoulder fit, ribbed crew neck.',
    category: 'T-Shirts', brand: 'VOID', section: 'mens',
    colors: ['Black', 'White', 'Ash Grey'],
  },
  {
    name: 'Slim White Dress Shirt', price: 4999,
    imageUrl: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80',
      'https://images.unsplash.com/photo-1604695573706-53170668f6a6?w=600&q=80',
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&q=80',
    ],
    description: 'Crisp poplin dress shirt with a modern slim cut. Spread collar, single-button cuffs.',
    category: 'Shirts', brand: 'PURITY', section: 'mens',
    colors: ['White', 'Light Blue', 'Black'],
  },
  {
    name: 'Charcoal Hoodie', price: 6499,
    imageUrl: 'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=600&q=80',
      'https://images.unsplash.com/photo-1509942774463-acf339cf87d5?w=600&q=80',
      'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=600&q=80',
    ],
    description: 'Ultra-soft 320gsm fleece hoodie in deep charcoal. Kangaroo pocket, adjustable drawstring hood.',
    category: 'Hoodies', brand: 'VOID', section: 'mens',
    colors: ['Charcoal', 'Black', 'Navy'],
  },
  {
    name: 'Black Slim Chinos', price: 7499,
    imageUrl: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&q=80',
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&q=80',
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&q=80',
    ],
    description: 'Tailored slim-fit chinos in matte black stretch cotton. Mid-rise waist, tapered leg.',
    category: 'Pants', brand: 'FORM', section: 'mens',
    colors: ['Black', 'Navy', 'Khaki'],
  },
  {
    name: 'Monochrome Bomber', price: 12499,
    imageUrl: 'https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=600&q=80',
      'https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=600&q=80',
      'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=600&q=80',
    ],
    description: 'Sleek satin bomber jacket in all black. Ribbed collar, cuffs and hem.',
    category: 'Jackets', brand: 'SHADE', section: 'mens',
    colors: ['Black', 'Olive', 'Navy'],
  },
  {
    name: 'Structured Blazer', price: 16999,
    imageUrl: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&q=80',
      'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=600&q=80',
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80',
    ],
    description: 'Single-button structured blazer in midnight black. Notch lapels, two-button sleeve vents.',
    category: 'Blazers', brand: 'FORM', section: 'mens',
    colors: ['Black', 'Charcoal', 'Navy'],
  },
  {
    name: 'Raw Hem Jeans', price: 9999,
    imageUrl: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80',
      'https://images.unsplash.com/photo-1475178626620-a4d074967452?w=600&q=80',
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&q=80',
    ],
    description: 'Slim-fit black denim with raw hem detail. 12oz stretch denim, five-pocket styling.',
    category: 'Jeans', brand: 'RAW', section: 'mens',
    colors: ['Black', 'Dark Blue', 'Grey'],
  },
  {
    name: 'Black Parka Coat', price: 20999,
    imageUrl: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=600&q=80',
      'https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=600&q=80',
      'https://images.unsplash.com/photo-1520975916090-3105956dac38?w=600&q=80',
    ],
    description: 'Heavy-duty parka in matte black with detachable fur-trim hood. Water-resistant shell.',
    category: 'Coats', brand: 'SHADE', section: 'mens',
    colors: ['Black', 'Olive', 'Khaki'],
  },

  // ── WOMENS ────────────────────────────────────────────────────────────────
  {
    name: 'White Linen Shirt', price: 5799,
    imageUrl: 'https://images.unsplash.com/photo-1604695573706-53170668f6a6?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1604695573706-53170668f6a6?w=600&q=80',
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80',
      'https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?w=600&q=80',
    ],
    description: 'Breathable Belgian linen shirt in pure white. Oversized relaxed fit, drop shoulders.',
    category: 'Shirts', brand: 'PURITY', section: 'womens',
    colors: ['White', 'Ecru', 'Sky Blue'],
  },
  {
    name: 'Grey Knit Sweater', price: 8299,
    imageUrl: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&q=80',
      'https://images.unsplash.com/photo-1608063615781-e2ef8c73d114?w=600&q=80',
      'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=600&q=80',
    ],
    description: 'Fine-knit merino wool sweater in medium grey. Ribbed cuffs and hem, relaxed crew neck.',
    category: 'Knitwear', brand: 'FIBER', section: 'womens',
    colors: ['Grey', 'Cream', 'Black', 'Dusty Pink'],
  },
  {
    name: 'Minimal Turtleneck', price: 6499,
    imageUrl: 'https://images.unsplash.com/photo-1608063615781-e2ef8c73d114?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1608063615781-e2ef8c73d114?w=600&q=80',
      'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&q=80',
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&q=80',
    ],
    description: 'Ribbed stretch-cotton turtleneck in off-white. Slim fit, mid-length body.',
    category: 'Tops', brand: 'FIBER', section: 'womens',
    colors: ['Off-White', 'Black', 'Camel', 'Sage'],
  },
  {
    name: 'Wide-Leg Trousers', price: 9199,
    imageUrl: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=80',
      'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&q=80',
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&q=80',
    ],
    description: 'Flowy wide-leg trousers in charcoal grey crepe. High-rise waist, full-length leg.',
    category: 'Pants', brand: 'FORM', section: 'womens',
    colors: ['Charcoal', 'Black', 'Camel', 'White'],
  },
  {
    name: 'Floral Wrap Dress', price: 7499,
    imageUrl: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&q=80',
      'https://images.unsplash.com/photo-1476234251651-f353703a034d?w=600&q=80',
      'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=600&q=80',
    ],
    description: 'Elegant wrap dress in flowing chiffon with a delicate floral print. V-neckline, tie waist.',
    category: 'Dresses', brand: 'BLOOM', section: 'womens',
    colors: ['Floral Blue', 'Floral Pink', 'Floral Black'],
  },
  {
    name: 'Oversized Trench Coat', price: 24999,
    imageUrl: 'https://images.unsplash.com/photo-1520975916090-3105956dac38?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1520975916090-3105956dac38?w=600&q=80',
      'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=600&q=80',
      'https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=600&q=80',
    ],
    description: 'Oversized double-breasted trench in ivory cotton gabardine. Storm flap, belted waist.',
    category: 'Coats', brand: 'SHADE', section: 'womens',
    colors: ['Ivory', 'Camel', 'Black'],
  },
  {
    name: 'Zip-Up Cardigan', price: 6999,
    imageUrl: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&q=80',
      'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&q=80',
      'https://images.unsplash.com/photo-1608063615781-e2ef8c73d114?w=600&q=80',
    ],
    description: 'Merino wool zip-up cardigan in pale grey. Fine-gauge knit, ribbed trims, slim fit.',
    category: 'Knitwear', brand: 'FIBER', section: 'womens',
    colors: ['Pale Grey', 'Cream', 'Black', 'Blush'],
  },
  {
    name: 'High-Waist Leggings', price: 4199,
    imageUrl: 'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=600&q=80',
      'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=600&q=80',
      'https://images.unsplash.com/photo-1609709295948-17d77cb2a69b?w=600&q=80',
    ],
    description: 'Sculpting high-waist leggings in matte compression fabric. 4-way stretch.',
    category: 'Activewear', brand: 'FLEX', section: 'womens',
    colors: ['Black', 'Charcoal', 'Navy', 'Burgundy'],
  },

  // ── BOYS ──────────────────────────────────────────────────────────────────
  {
    name: 'Boys Graphic Tee', price: 1699,
    imageUrl: 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600&q=80',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&q=80',
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80',
    ],
    description: 'Fun bold graphic tee in soft jersey cotton. Crew neck, regular fit.',
    category: 'T-Shirts', brand: 'KIDZ', section: 'boys',
    colors: ['White', 'Black', 'Blue', 'Red'],
  },
  {
    name: 'Boys Cargo Shorts', price: 2499,
    imageUrl: 'https://images.unsplash.com/photo-1591195853828-11db59a44f43?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1591195853828-11db59a44f43?w=600&q=80',
      'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&q=80',
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&q=80',
    ],
    description: 'Durable ripstop cargo shorts with six pockets. Adjustable waistband, knee-length.',
    category: 'Shorts', brand: 'KIDZ', section: 'boys',
    colors: ['Khaki', 'Navy', 'Black', 'Olive'],
  },
  {
    name: 'Boys Denim Jacket', price: 3799,
    imageUrl: 'https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?w=600&q=80',
      'https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=600&q=80',
      'https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=600&q=80',
    ],
    description: 'Classic washed denim jacket sized for boys. Button front, chest pockets, ribbed cuffs.',
    category: 'Jackets', brand: 'MINI', section: 'boys',
    colors: ['Light Blue', 'Dark Blue', 'Black'],
  },
  {
    name: 'Boys Jogger Set', price: 3299,
    imageUrl: 'https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=600&q=80',
      'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=600&q=80',
      'https://images.unsplash.com/photo-1509942774463-acf339cf87d5?w=600&q=80',
    ],
    description: 'Matching fleece hoodie and jogger set. Soft brushed interior, elasticated waist.',
    category: 'Sets', brand: 'KIDZ', section: 'boys',
    colors: ['Grey', 'Navy', 'Black', 'Red'],
  },
  {
    name: 'Boys Polo Shirt', price: 2099,
    imageUrl: 'https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?w=600&q=80',
      'https://images.unsplash.com/photo-1571945153237-4929e783af4a?w=600&q=80',
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80',
    ],
    description: 'Smart pique cotton polo with three-button placket. Regular fit, ribbed collar.',
    category: 'Polo', brand: 'MINI', section: 'boys',
    colors: ['White', 'Navy', 'Red', 'Green'],
  },
  {
    name: 'Boys Hooded Sweatshirt', price: 2899,
    imageUrl: 'https://images.unsplash.com/photo-1509942774463-acf339cf87d5?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1509942774463-acf339cf87d5?w=600&q=80',
      'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=600&q=80',
      'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600&q=80',
    ],
    description: 'Cosy pullover hoodie in soft French terry. Kangaroo pocket, printed chest graphic.',
    category: 'Hoodies', brand: 'KIDZ', section: 'boys',
    colors: ['Blue', 'Grey', 'Black', 'Orange'],
  },

  // ── GIRLS ─────────────────────────────────────────────────────────────────
  {
    name: 'Girls Ruffle Dress', price: 2899,
    imageUrl: 'https://images.unsplash.com/photo-1476234251651-f353703a034d?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1476234251651-f353703a034d?w=600&q=80',
      'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&q=80',
      'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=600&q=80',
    ],
    description: 'Sweet tiered ruffle dress in soft cotton voile. Round neck, A-line silhouette.',
    category: 'Dresses', brand: 'BLOOM', section: 'girls',
    colors: ['Pastel Pink', 'Lilac', 'Yellow', 'Mint'],
  },
  {
    name: 'Girls Denim Skirt', price: 2299,
    imageUrl: 'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=600&q=80',
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=80',
      'https://images.unsplash.com/photo-1476234251651-f353703a034d?w=600&q=80',
    ],
    description: 'Cute A-line denim skirt with a button-front detail. Elasticated back waist.',
    category: 'Skirts', brand: 'MINI', section: 'girls',
    colors: ['Light Blue', 'Dark Blue', 'Pink'],
  },
  {
    name: 'Girls Floral Blouse', price: 1899,
    imageUrl: 'https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?w=600&q=80',
      'https://images.unsplash.com/photo-1604695573706-53170668f6a6?w=600&q=80',
      'https://images.unsplash.com/photo-1476234251651-f353703a034d?w=600&q=80',
    ],
    description: 'Light floral chiffon blouse with flutter sleeves and a smocked tie waist.',
    category: 'Tops', brand: 'BLOOM', section: 'girls',
    colors: ['Floral Pink', 'Floral Blue', 'Floral Yellow'],
  },
  {
    name: 'Girls Legging Set', price: 2799,
    imageUrl: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=600&q=80',
      'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=600&q=80',
      'https://images.unsplash.com/photo-1609709295948-17d77cb2a69b?w=600&q=80',
    ],
    description: 'Comfortable stretch legging and coordinating top set. Soft cotton blend.',
    category: 'Sets', brand: 'FLEX', section: 'girls',
    colors: ['Pink', 'Purple', 'Teal', 'Black'],
  },
  {
    name: 'Girls Zip Hoodie', price: 3099,
    imageUrl: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=600&q=80',
      'https://images.unsplash.com/photo-1509942774463-acf339cf87d5?w=600&q=80',
      'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=600&q=80',
    ],
    description: 'Cosy zip-up hoodie in brushed fleece. Full zip, two side pockets, embroidered logo.',
    category: 'Hoodies', brand: 'KIDZ', section: 'girls',
    colors: ['Light Pink', 'Lilac', 'Mint', 'White'],
  },
  {
    name: 'Girls Graphic Tee', price: 1699,
    imageUrl: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&q=80',
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80',
      'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600&q=80',
    ],
    description: 'Soft cotton graphic tee with a fun print. Regular fit, round neck.',
    category: 'T-Shirts', brand: 'KIDZ', section: 'girls',
    colors: ['White', 'Pink', 'Yellow', 'Lavender'],
  },

  // ── FOOTWEAR ──────────────────────────────────────────────────────────────
  {
    name: 'White Leather Sneakers', price: 7499,
    imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80',
      'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&q=80',
      'https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=600&q=80',
    ],
    description: 'Clean minimal leather sneakers with a cushioned insole and rubber cupsole.',
    category: 'Sneakers', brand: 'SOLE', section: 'footwear',
    colors: ['White', 'White/Black', 'All Black'],
  },
  {
    name: 'Black Chelsea Boots', price: 11699,
    imageUrl: 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=600&q=80',
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80',
      'https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=600&q=80',
    ],
    description: 'Sleek pull-on Chelsea boots in genuine full-grain leather. Elastic side panels.',
    category: 'Boots', brand: 'SOLE', section: 'footwear',
    colors: ['Black', 'Tan', 'Dark Brown'],
  },
  {
    name: 'Running Shoes', price: 9199,
    imageUrl: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&q=80',
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80',
      'https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=600&q=80',
    ],
    description: 'Lightweight responsive running shoes with engineered mesh upper and foam midsole.',
    category: 'Sports', brand: 'STRIDE', section: 'footwear',
    colors: ['Black/White', 'All White', 'Grey/Neon', 'Navy'],
  },
  {
    name: 'Suede Loafers', price: 9999,
    imageUrl: 'https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=600&q=80',
      'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=600&q=80',
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80',
    ],
    description: 'Soft suede penny loafers with a leather lining and rubber sole.',
    category: 'Loafers', brand: 'SOLE', section: 'footwear',
    colors: ['Charcoal', 'Tan', 'Burgundy', 'Navy'],
  },
  {
    name: 'Leather Sandals', price: 4199,
    imageUrl: 'https://images.unsplash.com/photo-1603487742131-4160ec999306?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1603487742131-4160ec999306?w=600&q=80',
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80',
      'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=600&q=80',
    ],
    description: 'Minimalist two-strap leather sandals with a contoured footbed and lightweight rubber sole.',
    category: 'Sandals', brand: 'STRIDE', section: 'footwear',
    colors: ['Tan', 'Black', 'White'],
  },
  {
    name: 'High-Top Canvas', price: 3799,
    imageUrl: 'https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=600&q=80',
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&q=80',
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80',
    ],
    description: 'Classic high-top canvas sneakers with vulcanised rubber sole and metal eyelets.',
    category: 'Sneakers', brand: 'STRIDE', section: 'footwear',
    colors: ['Black', 'White', 'Red', 'Navy'],
  },

  // ── ACCESSORIES ───────────────────────────────────────────────────────────
  {
    name: 'Leather Belt', price: 3299,
    imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80',
      'https://images.unsplash.com/photo-1627123424574-724758594e93?w=600&q=80',
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80',
    ],
    description: 'Full-grain leather belt with a matte pin-buckle. 35mm width, edge-stitched.',
    category: 'Belts', brand: 'FORM', section: 'accessories',
    colors: ['Black', 'Tan', 'Dark Brown'],
  },
  {
    name: 'Canvas Tote Bag', price: 2499,
    imageUrl: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80',
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80',
      'https://images.unsplash.com/photo-1577803645773-f96470509666?w=600&q=80',
    ],
    description: '16oz heavyweight canvas tote in natural beige. Reinforced handles, internal zip pocket.',
    category: 'Bags', brand: 'CARRY', section: 'accessories',
    colors: ['Natural', 'Black', 'Navy', 'Olive'],
  },
  {
    name: 'Wool Beanie', price: 2099,
    imageUrl: 'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=600&q=80',
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80',
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80',
    ],
    description: 'Fine-ribbed merino wool beanie with a fold-up cuff. Warm, itch-free, packable.',
    category: 'Hats', brand: 'FIBER', section: 'accessories',
    colors: ['Charcoal', 'Black', 'Cream', 'Navy', 'Red'],
  },
  {
    name: 'Minimalist Silver Watch', price: 16999,
    imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80',
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80',
      'https://images.unsplash.com/photo-1627123424574-724758594e93?w=600&q=80',
    ],
    description: 'Clean dial minimalist watch with a fine mesh stainless steel strap. 36mm case.',
    category: 'Watches', brand: 'TICK', section: 'accessories',
    colors: ['Silver/White', 'Silver/Black', 'Gold/White', 'Rose Gold'],
  },
  {
    name: 'Aviator Sunglasses', price: 4999,
    imageUrl: 'https://images.unsplash.com/photo-1577803645773-f96470509666?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1577803645773-f96470509666?w=600&q=80',
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80',
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80',
    ],
    description: 'Classic double-bridge aviator sunglasses with UV400 polarised lenses.',
    category: 'Eyewear', brand: 'SHADE', section: 'accessories',
    colors: ['Gold/Green', 'Silver/Blue', 'Black/Smoke'],
  },
  {
    name: 'Slim Leather Wallet', price: 3799,
    imageUrl: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1627123424574-724758594e93?w=600&q=80',
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80',
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80',
    ],
    description: 'Ultra-slim bifold wallet in vegetable-tanned full-grain leather. RFID blocking.',
    category: 'Wallets', brand: 'FORM', section: 'accessories',
    colors: ['Black', 'Tan', 'Dark Brown', 'Burgundy'],
  },
  {
    name: 'Knitted Scarf', price: 2799,
    imageUrl: 'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=600&q=80',
      'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=600&q=80',
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80',
    ],
    description: 'Chunky-knit merino wool scarf in a classic ribbed pattern. Fringe-trimmed ends.',
    category: 'Scarves', brand: 'FIBER', section: 'accessories',
    colors: ['Camel', 'Charcoal', 'Cream', 'Burgundy'],
  },
];

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected');

    await Product.deleteMany({});
    console.log('Existing products cleared');

    const inserted = await Product.insertMany(products);
    console.log(`✅  ${inserted.length} products seeded successfully`);

    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err.message);
    process.exit(1);
  }
};

seed();