# WordPress Theme - Style Guide #09

## Overview

An optimized WordPress theme built with Timber (Twig), Tailwind CSS, SCSS, and Gulp build system. Features dual CSS compilation for performance optimization, ACF blocks support, and automated deployment capabilities.

## Key Features

- **🚀 Performance Optimized**: Dual CSS compilation system (main bundle + AOS animations)
- **⚡ Fast Admin Interface**: AOS styles excluded from WordPress admin for improved performance
- **🎨 Modern Workflow**: Timber 2.3 (Twig), Tailwind CSS, SCSS preprocessing
- **🔧 Build Automation**: Gulp-powered build system with live reload
- **📱 Component-Based**: Modular SCSS architecture with ACF blocks
- **🚢 Easy Deployment**: Multi-server deployment automation
- **🎯 Admin Optimizations**: Enhanced block editor experience

## Quick Start

### Prerequisites

- Node.js (v14 or higher)
- Composer
- WordPress installation
- ACF Pro plugin

### Installation

1. **Install Dependencies**
   ```bash
   npm install
   composer install
   ```

2. **Development Build**
   ```bash
   npm run dev
   ```

3. **Production Build**
   ```bash
   npm run prod
   ```

## Project Structure

### Core Architecture

```
theme-root/
├── css/                    # Generated CSS files (gitignored)
│   ├── bundle.css         # Main theme styles (no AOS)
│   └── aos.css            # Animation styles (frontend only)
├── js/                    # JavaScript files
│   ├── aos.min.js         # AOS animation library
│   ├── swiper.min.js      # Swiper carousel library
│   ├── bundle.js          # Custom theme scripts
│   └── bundle.min.js      # Generated minified bundle
├── scss/                  # Source SCSS files
│   ├── bundle.scss        # Main SCSS entry point
│   ├── aos-frontend.scss  # AOS-only compilation entry
│   ├── components/        # UI components
│   ├── blocks/           # ACF block styles
│   └── plugins/          # Third-party plugin styles
├── templates/            # Twig template files
│   ├── blocks/          # ACF block templates
│   └── partial/         # Partial templates
├── functions.php         # Theme functionality
├── blocks.php           # ACF block definitions
├── composer.json        # PHP dependencies
├── package.json         # Node dependencies
├── gulpfile.js          # Build system configuration
├── tailwind.config.js   # Tailwind CSS configuration
└── deploy.sh           # Deployment script
```

## Build System

### Available Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development with file watching |
| `npm run build` | Build optimized files without minification |
| `npm run prod` | Build production-ready minified files |

### Gulp Tasks

- **`gulp`** (default): Development mode with live reload
- **`gulp css`**: Compile main CSS bundle only
- **`gulp aos`**: Compile AOS CSS only  
- **`gulp js`**: Process JavaScript files
- **`gulp build`**: Clean build without server
- **`gulp prod`**: Production build with minification

### Dual CSS System

#### Main Bundle (`bundle.css`)
- Core theme styles
- Tailwind CSS utilities
- Component styles
- Block styles
- **Excludes**: AOS animations for admin performance

#### AOS Bundle (`aos.css`)
- Animation styles only
- Loaded conditionally on frontend
- **Not loaded in WordPress admin**
- Improves admin interface performance

## Performance Optimizations

### Admin Performance
- **AOS CSS excluded from admin**: Prevents heavy animation styles from loading in WordPress admin
- **Custom sidebar width**: 550px for better block editing experience
- **Conditional asset loading**: Scripts and styles load only where needed

### Frontend Performance
- **Separate animation bundle**: AOS styles compiled separately
- **Tailwind purging**: Unused CSS automatically removed
- **Asset minification**: Production builds are optimized
- **Browser caching**: Proper versioning for cache busting

## ACF Blocks

### Block Architecture

The theme includes 30+ custom ACF blocks with full Timber integration:

- **Banner blocks**: Hero sections, call-to-actions
- **Content blocks**: Text, images, galleries
- **Interactive blocks**: Forms, maps, testimonials
- **Layout blocks**: Grids, columns, sidebars

### Block Development

1. **Define block** in `blocks.php`
2. **Create Twig template** in `templates/blocks/`
3. **Add styles** in `scss/blocks/`
4. **Build and test**

### Block Registration Example

```php
// blocks.php
$banner = array(
    'name'            => 'banner',
    'title'           => __( 'Banner', 'rotatedigital' ),
    'render_callback' => 'my_acf_block_render_callback',
    'category'        => 'rotatedigital-blocks',
    'icon'            => 'money',
    'keywords'        => array( 'banner' ),
);
```

## Timber 2.3 Integration

### Updated Syntax

The theme uses the latest Timber 2.3 syntax:

```php
// Context setup
$context = Timber::context();

// Post objects
$context['post'] = new Timber\Post();
$context['posts'] = new Timber\PostQuery();

// Rendering
Timber::render('template.twig', $context);
```

### Template Usage

```twig
{# templates/page.twig #}
{% extends "base.twig" %}

{% block content %}
    <h1>{{ post.title }}</h1>
    <div class="content">
        {{ post.content }}
    </div>
{% endblock %}
```

## Tailwind CSS Configuration

### Content Sources
- PHP files: `*.php`
- Twig templates: `templates/**/*.twig`
- JavaScript files: `js/**/*.js`

### AOS Exclusions
```javascript
content: [
  './*.php',
  './templates/**/*.twig',
  './js/**/*.js',
  '!./scss/plugins/aos.scss',      // Excluded from scanning
  '!./scss/aos-frontend.scss'      // Excluded from scanning
]
```

### Custom Configuration
- **Custom colors**: Theme-specific color palette
- **Extended spacing**: Additional padding/margin utilities
- **Custom screens**: Responsive breakpoints
- **Font families**: Theme typography system

## Deployment

### Multi-Server Deployment

The theme includes an automated deployment script supporting multiple servers:

```bash
# Configure servers in deploy.sh
SERVERS=(
  "user@server1.com:/path/to/theme"
  "user@server2.com:/path/to/theme"
)

# Deploy to all servers
./deploy.sh
```

### Deployment Features

- **Production build**: Automatically runs `npm run prod`
- **Git operations**: Resets and pulls latest changes
- **File cleanup**: Removes development files from production
- **Multi-server support**: Deploy to multiple environments
- **Error handling**: Comprehensive error reporting
- **File verification**: Ensures required files exist

### Deployment Commands

```bash
./deploy.sh           # Full deployment
./deploy.sh --build   # Build only
./deploy.sh --verify  # Verify files only
./deploy.sh --help    # Show help
```

## Development Workflow

### 1. Setup
```bash
npm install
composer install
```

### 2. Development
```bash
npm run dev
# Starts file watching and live reload
```

### 3. Building
```bash
npm run build   # Development build
npm run prod    # Production build
```

### 4. Deployment
```bash
./deploy.sh     # Deploy to configured servers
```

## File Watching

The build system watches these file types:

- **Twig templates**: `templates/**/*.twig`
- **SCSS files**: `scss/**/*.scss`
- **JavaScript**: `js/**/*.js`
- **PHP files**: `*.php`

Changes trigger automatic rebuilds and browser refresh.

## Browser Support

- **Modern browsers**: Chrome, Firefox, Safari, Edge
- **Responsive design**: Mobile-first approach
- **CSS Grid**: Modern layout techniques
- **CSS Custom Properties**: For dynamic theming

## Troubleshooting

### Common Issues

#### Build Errors
```bash
# Clear node modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

#### SCSS Compilation Errors
```bash
# Check SCSS syntax
npm run build
# Check gulp logs for specific errors
```

#### Missing CSS Files
```bash
# Verify required source files exist
ls -la scss/bundle.scss scss/aos-frontend.scss
ls -la scss/plugins/aos.scss

# Rebuild if files are missing
npm run prod
```

#### Timber Errors
```bash
# Check Timber installation
composer install

# Verify Timber namespace usage in PHP files
grep -r "TimberPost\|TimberTerm" . --include="*.php"
```

### Performance Issues

#### Slow Admin Interface
- Verify AOS CSS is not loading in admin
- Check functions.php for proper conditional loading
- Disable unnecessary plugins in admin

#### Large CSS Files
- Run production build to enable purging
- Check Tailwind configuration for content paths
- Verify AOS styles are separated

## Contributing

### Code Standards
- **PHP**: WordPress coding standards
- **CSS**: BEM methodology for custom CSS
- **JavaScript**: ES6+ features supported
- **Twig**: Clean, semantic templates

### Git Workflow
1. Create feature branch
2. Make changes
3. Run `npm run prod` to test production build
4. Commit with descriptive messages
5. Create pull request

## License

This theme is licensed under GPL v2 or later.

## Support

For issues and questions:
1. Check this documentation
2. Review build logs for errors
3. Verify file structure matches requirements
4. Test with production build

## Changelog

### v2.0.0 (Current)
- ✅ Dual CSS compilation system
- ✅ Timber 2.3 compatibility
- ✅ Performance optimizations
- ✅ Multi-server deployment
- ✅ Enhanced admin experience
- ✅ Automated build system

### v1.0.0
- Initial theme release
- Basic Timber integration
- ACF blocks support
- Tailwind CSS integration