# Site-ul de Psihologie - Psiholog Hreniuc Liviu-Ioan

Site web profesional pentru o practică de psihologie construit cu HTML, CSS și JavaScript vanilla.

## Funcționalități

### 🏠 **Pagina de Acasă**
- Secțiune hero cu call-to-action
- Prezentare servicii cu carduri
- Secțiune abordare profesională
- Design curat și modern

### 👩‍⚕️ **Pagina Despre**
- Biografie profesională și acreditări
- Educație și certificări
- Specializări terapeutice
- Placeholder pentru fotografia profesională

### 📝 **Pagina Blog**
- Articole de blog dinamice încărcate din date JSON
- Articole importate din aplicația BlogManager
- Vizualizare modală pentru articole complete
- Conținut profesional de sănătate mentală

### 📞 **Pagina Contact**
- Formular de contact cu validare
- Informații despre cabinet și program
- Detalii asigurări și plăți
- Resurse de criză

## Technical Details

### Structure
```
psychology-website/
├── index.html          # Main HTML file with all pages
├── css/
│   └── styles.css      # Complete styling
├── js/
│   └── main.js         # JavaScript functionality
└── README.md           # This file
```

### Features Implemented
- ✅ Single-page application with JavaScript navigation
- ✅ Responsive design for mobile and desktop
- ✅ Professional color scheme and typography
- ✅ Smooth animations and transitions
- ✅ Contact form with validation
- ✅ Blog articles from JSON data
- ✅ Modal popups for full articles
- ✅ Professional psychology content

### Browser Compatibility
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Responsive design for mobile devices
- No external dependencies

## Simple Blog Integration

The blog section loads articles from your BlogManager application using a simple export feature built right into the app!

### How It Works
1. **Export articles:** Click "Export for Website" button in BlogManager
2. **Copy the file:** Move the generated `articles-data.js` file to this website folder  
3. **View on website:** Open `index.html` and navigate to the Blog page
4. **Update articles:** Repeat the export process whenever you add new articles
5. **Refresh browser:** Press F5 to reload the page and see new content

### Features
- ✅ Built-in export button in BlogManager application
- ✅ No external scripts or batch files needed
- ✅ Works directly from file system
- ✅ Articles displayed exactly as written in BlogManager
- ✅ Simple drag-and-drop file copying
- ✅ Original article content and metadata preserved

## How to Use

### Quick Start (with your BlogManager articles):
1. **Export articles:** Open BlogManager and click "Export for Website" button
2. **Copy the file:** Move the generated `articles-data.js` file to this website folder
3. **Open website:** Double-click `index.html` to open in your browser
4. **Navigate to Blog:** Click "Blog" in the navigation
5. **See your articles:** Your BlogManager articles will be displayed!

### To Update Articles:
1. **Create new articles** in your BlogManager application
2. **Export again:** Click "Export for Website" button in BlogManager
3. **Replace the file:** Copy the new `articles-data.js` file to this website folder
4. **Refresh the page:** Press F5 in your browser to see the new articles

### Without BlogManager articles:
- Simply open `index.html` and the blog will show helpful instructions

## Customization

### Colors
- Primary: #667eea (blue gradient)
- Secondary: #764ba2 (purple gradient)
- Success: #28a745 (green)
- Text: #2c3e50 (dark blue-gray)

### Fonts
- Primary: 'Segoe UI' font stack
- Clean, professional typography

### Layout
- Responsive grid system
- Mobile-first design approach
- Professional card-based layout

## License

Created for demonstration purposes. All content is placeholder professional psychology information.
