# Image Replacement & Adding School Projects Guide

The site currently includes curated placeholder architectural & school photography so you can preview the finished layout immediately. Replacing them with Fourie Building Group's real project photos is quick and requires **no build tools**.

---

## Option 1: Fastest Photo Swap (Same Filenames — Zero Code Edits!)

Simply replace any of these files inside `assets/images/` with your real `.jpg` photos using the **exact same filename** (you can do this directly in the GitHub website via **Add file → Upload files**):

| File Path | Where It Appears | Recommended Orientation |
| :--- | :--- | :--- |
| `assets/images/hero-main.jpg` | Main Hero showcase & Gallery | Landscape (`16:9`, ~1600px wide) |
| `assets/images/project-reno-extension.jpg` | Services Bento Grid (Tall Left) & Gallery | Landscape (`4:3`, ~1280px wide) |
| `assets/images/project-reno-interior.jpg` | Interactive Project Gallery | Landscape (`4:3`, ~1280px wide) |
| `assets/images/project-planning-framing.jpg` | Interactive Project Gallery | Landscape (`4:3`, ~1280px wide) |
| `assets/images/community-craft.jpg` | About / Community & Tamariki Section | Landscape (`4:3`, ~1280px wide) |
| `assets/images/schools/kura-exterior.jpg` | East Coast Rural Kura — Photo 1 & Gallery | Landscape (`16:9`, ~1400px wide) |
| `assets/images/schools/kura-interior.jpg` | East Coast Rural Kura — Photo 2 & Bento Card | Landscape (`4:3`, ~1280px wide) |
| `assets/images/schools/paengaroa-exterior.jpg` | Paengaroa School — Photo 1 & Gallery | Landscape (`16:9`, ~1400px wide) |
| `assets/images/schools/paengaroa-interior.jpg` | Paengaroa School — Photo 2 | Landscape (`4:3`, ~1280px wide) |

> **Tip:** Aim to keep each uploaded JPEG under **400 KB** (1200–1600px wide) so the site stays lightning-fast on mobile connections.

---

## Option 2: Adding a New School Project Section Later

Every standout school section in `#schools` is automatically built from **`js/schools-data.js`**. To add School #3, #4, #5, etc.:

1. Upload the new school's photos into `assets/images/schools/` (for example: `new-school-01.jpg`, `new-school-02.jpg`).
2. Open `js/schools-data.js` and paste a new block right before the closing `];`:

```js
  {
    id: "brookfield-college",
    badge: "School Project 03",
    name: "Brookfield College",
    location: "Tauranga, Bay of Plenty",
    subtitle: "Classroom Upgrade & Covered Walkway",
    summary: "Short overview of what Fourie Building Group delivered for the school.",
    specs: [
      { label: "Delivery Scope", value: "Classroom Upgrade" },
      { label: "Location", value: "Tauranga" },
      { label: "Procurement", value: "Preferred School Supplier" },
      { label: "Completion", value: "Delivered On Schedule" }
    ],
    highlights: [
      "Key build detail 1",
      "Key build detail 2",
      "Key build detail 3"
    ],
    enquiryTopic: "School Projects",
    images: [
      {
        src: "assets/images/schools/new-school-01.jpg",
        label: "Exterior View",
        alt: "Completed school exterior build"
      },
      {
        src: "assets/images/schools/new-school-02.jpg",
        label: "Interior View",
        alt: "Completed classroom interior"
      }
    ]
  }
```

Save the file and the new school section automatically appears on the website with its own multi-photo switcher, specs, and full-screen lightbox gallery!

---

## Option 3: Updating Gallery Cards (`js/projects-data.js`)

To add or edit residential renovations, planning projects, or additional gallery entries, open `js/projects-data.js` and add/edit an object in `window.FBG_PROJECTS` using one of the three categories:
- `"renovations"` (Renovations & Additions)
- `"schools"` (School & Kura Builds)
- `"planning"` (Planning & Management)
