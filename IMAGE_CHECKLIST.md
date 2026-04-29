# Image Asset Checklist
All images go in: `/public/images/`

---

## 1. Hero Background
| File name        | Section | Notes |
|------------------|---------|-------|
| `hero-bg.jpg`    | Hero section (full-width background) | The family walking photo. Export at 1440px wide minimum. |

---

## 2. Partner / Attorney Photos
| File name                       | Person              | Section |
|---------------------------------|---------------------|---------|
| `partner-deer-designer.jpg`     | Deer Designer (Managing Partner) | Meet Our Partners |
| `partner-amanda-knight.jpg`     | Amanda C. Knight (Partner)       | Meet Our Partners |
| `partner-autumn-osbourne.jpg`   | Autumn D. Osbourne (Partner)     | Meet Our Partners |

> Portrait cards are **278 × 370 px** — export photos cropped to roughly that aspect ratio (3:4 portrait).

---

## 3. Office Photos
| File name                   | Office Location       | Section |
|-----------------------------|-----------------------|---------|
| `office-durham.jpg`         | Durham Office         | Offices |
| `office-cary.jpg`           | Cary Office           | Offices |
| `office-wake-forest.jpg`    | Wake Forest Office    | Offices |
| `office-pittsboro.jpg`      | Pittsboro Office      | Offices |

> Office images display at **270 × 150 px** — landscape crop.

---

## 4. Logo
| File name    | Section | Notes |
|--------------|---------|-------|
| `logo.svg`   | Navbar + Footer | Export the deer logo as SVG for sharpest result. PNG is fine too → rename to `logo.png` and update the code. |

---

## Summary — all 9 files at a glance
```
/public/images/
├── hero-bg.jpg
├── logo.svg
├── partner-deer-designer.jpg
├── partner-amanda-knight.jpg
├── partner-autumn-osbourne.jpg
├── office-durham.jpg
├── office-cary.jpg
├── office-wake-forest.jpg
└── office-pittsboro.jpg
```

---

## How to swap them in after saving

### Hero (automatic — already wired up)
Just drop `hero-bg.jpg` in `/public/images/` and it loads instantly.

### Partner photos — open `Partners.tsx` and change each card's style:
```tsx
// Before (placeholder dark color):
style={{ backgroundColor: partner.bgColor }}

// After (real photo):
style={{ backgroundImage: `url('/images/partner-deer-designer.jpg')` }}
```

### Office photos — open `Offices.tsx` and replace the placeholder div:
```tsx
// Before:
<div className={styles.officeImage}> ... placeholder ... </div>

// After:
<img src="/images/office-durham.jpg" alt="Durham Office" className={styles.officeImage} />
```

### Logo — open `Navbar.tsx`, find the TODO comment, and replace the SVG with:
```tsx
import Image from "next/image";
<Image src="/images/logo.svg" alt="Deer Designer Family Law" width={35} height={35} />
```
