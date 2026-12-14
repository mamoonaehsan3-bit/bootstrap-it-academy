# 🎓 CodeNest IT Academy: Bootstrap 5 Website

A responsive website for an IT training institute, built with **Bootstrap 5**, Bootstrap Icons and vanilla JavaScript.

🔗 **Live demo:** https://mamoonaehsan3-bit.github.io/bootstrap-it-academy/

## Bootstrap features used

| Component | Where |
|-----------|-------|
| Navbar + collapse + scrollspy | Fixed top menu that highlights the current section |
| Carousel (fade) | Hero slider with indicators and controls |
| Grid system & cards | Course cards (`row`, `col-md-6 col-lg-4`) |
| Nav pills | Course category filter |
| Accordion | FAQ section |
| Modal | Enrollment form, opened from any course card |
| Form validation | Bootstrap's `needs-validation` / `was-validated` styles |
| Toasts | Success messages after submitting a form |
| Utilities | Spacing, flexbox, colours, shadows, opacity |

## JavaScript

- Course cards rendered from a JavaScript array, with category filtering
- Clicking **Enroll** on a card opens the modal with that course pre-selected
- Uses the Bootstrap JS API: `bootstrap.Modal`, `bootstrap.Toast`, `bootstrap.Collapse`

## Files

```
bootstrap-it-academy/
├── index.html   # layout using Bootstrap components
├── style.css    # small custom styles
├── script.js    # course data, filters, forms, modal and toasts
└── README.md
```

## Author

**Mamoona Ehsan**, web developer · [Upwork](https://www.upwork.com/freelancers/~017c877a1e4f47698b)
