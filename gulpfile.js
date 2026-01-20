/*
  Usage:
  1. npm install //To install all dev dependencies of package
  2. npm run dev //To start development and server for live preview
  3. npm run build //To generate build files
  4. npm run prod //To generate minified files for live server with PurgeCSS
*/

// Use graceful-fs to handle file descriptor limits
const gracefulFs = require('graceful-fs');
gracefulFs.gracefulify(require('fs'));

const { src, dest, task, watch, series, parallel } = require('gulp');
const del = require('del'); //For Cleaning build/dist for fresh export
const options = require("./config"); //paths and other options from config.js
const browserSync = require('browser-sync').create();

const sass = require('gulp-sass')(require('sass')); //For Compiling SASS files
const postcss = require('gulp-postcss'); //For Compiling tailwind utilities with tailwind config
const concat = require('gulp-concat'); //For Concatinating js,css files
const uglify = require('gulp-terser');//To Minify JS files
const imagemin = require('gulp-imagemin'); //To Optimize Images
const cleanCSS = require('gulp-clean-css');//To Minify CSS files
const purgecss = require('gulp-purgecss');// Remove Unused CSS from Styles
const autoprefixer = require('gulp-autoprefixer');
//Note : Webp still not supported in major browsers including firefox
//const webp = require('gulp-webp'); //For converting images to WebP format
//const replace = require('gulp-replace'); //For Replacing img formats to webp in html
const logSymbols = require('log-symbols'); //For Symbolic Console logs :) 

//Load Previews on Browser on dev
function livePreview(done){
  browserSync.init({
    proxy: "http://localhost:10028",
    port: 3000,
    notify: false,
    ui: false,
    open: false
  });
  done();
} 

// Triggers Browser reload
function previewReload(done){
  console.log("\n\t" + logSymbols.info,"Reloading Browser Preview.\n");
  browserSync.reload();
  done();
}

// DEVELOPMENT ////////////////////////////////////////////////
// Clean CSS Bundle
function cleanCSSBundle(){
  console.log("\n\t" + logSymbols.info,"Cleaning CSS bundle for fresh start.\n");
  return del([`${options.paths.css}/bundle.css`]);
}

// Clean AOS Bundle  
function cleanAOSBundle(){
  console.log("\n\t" + logSymbols.info,"Cleaning AOS bundle for fresh start.\n");
  return del([`${options.paths.css}/aos.css`]);
}

// Clean JS Bundle
function cleanJSBundle(){
  console.log("\n\t" + logSymbols.info,"Cleaning JS bundle for fresh start.\n");
  return del([`${options.paths.js}/bundle.min.js`]);
}

// Main Style Processing (bundle.scss - excludes AOS)
function devStyles(){
  const tailwindcss = require('tailwindcss'); 
  return src(`${options.paths.scss}/bundle.scss`)
    .pipe(sass({
      silenceDeprecations: ['legacy-js-api'],
      quietDeps: true
    }).on('error', sass.logError))
    .pipe(postcss([tailwindcss(options.config.tailwindjs)]))
    .pipe(cleanCSS({
      advanced: false,
      compatibility: '',
      keepBreaks: false,
      keepSpecialComments: 0
    }))
    .pipe(concat({ path: 'bundle.css'}))
    .pipe(dest(options.paths.css));
}

// AOS Style Processing (aos-frontend.scss - AOS only)
function devAOSStyles(){
  return src(`${options.paths.scss}/aos-frontend.scss`)
    .pipe(sass({
      silenceDeprecations: ['legacy-js-api'],
      quietDeps: true
    }).on('error', sass.logError))
    .pipe(cleanCSS({
      advanced: false,
      compatibility: '',
      keepBreaks: false,
      keepSpecialComments: 0
    }))
    .pipe(concat({ path: 'aos.css'}))
    .pipe(dest(options.paths.css));
}

// Scripts Processing
function devScripts(){
  return src([
    `${options.paths.js}/aos.min.js`,
    `${options.paths.js}/swiper.min.js`,
    `${options.paths.js}/svg-inject.min.js`,
    `${options.paths.js}/easePaginate.js`,
    `${options.paths.js}/bundle.js`
  ]).pipe(concat({ path: 'bundle.min.js'})).pipe(dest(options.paths.js));
}

// Copying Images
function devImages(){
  return src(`./images/**/*`).pipe(dest(`./images`));
}
// Copying Includes
function devIncludes(){
  return src(`./core_js/**/*`).pipe(dest(`./core_js`));
}
// Copying Fonts
function devFonts(){
  return src(`./fonts/**/*`).pipe(dest(`./fonts`));
} 

// Watching files for changes
function watchFiles(done){
  // Watch templates for CSS rebuilds (less frequent, only when styles need to change)
  watch([`${options.paths.templates}/**/*.twig`], { ignoreInitial: true, usePolling: false }, series(devStyles, devAOSStyles, previewReload));
  
  // Watch SCSS files for style changes
  watch([options.config.tailwindjs, `${options.paths.scss}/bundle.scss`, `${options.paths.scss}/components/**/*.scss`, `${options.paths.scss}/blocks/**/*.scss`, `${options.paths.scss}/core/**/*.scss`, `${options.paths.scss}/plugins/swiper.scss`], { ignoreInitial: true }, series(devStyles, previewReload));
  
  // Watch AOS specific files
  watch([`${options.paths.scss}/aos-frontend.scss`, `${options.paths.scss}/plugins/aos.scss`], { ignoreInitial: true }, series(devAOSStyles, previewReload));
  
  // Watch JS files
  watch([`${options.paths.js}/**/*.js`, `!${options.paths.js}/bundle.min.js`], { ignoreInitial: true }, series(devScripts, previewReload));
  
  // Watch PHP files only (removed duplicate twig watching)
  watch([`*.php`], { ignoreInitial: true }, series(previewReload));
  
  // Watch asset directories with reduced frequency
  watch([`./images/**/*`], { ignoreInitial: true, delay: 500 }, series(devImages, previewReload));
  watch([`./core_js/**/*`], { ignoreInitial: true, delay: 500 }, series(devIncludes, previewReload));
  
  console.log("\n\t" + logSymbols.info,"Watching for Changes..\n");
  done();
}

// PRODUCTION ////////////////////////////////////////////////
//Production Tasks (Optimized Build for Live/Production Sites)
function prodClean(){
  console.log("\n\t" + logSymbols.info,"Cleaning build folder for fresh start.\n");
  return del(["./build"]);
}

// Production: Main CSS with PurgeCSS
function prodStyles() {
  const tailwindcss = require('tailwindcss');
  return src(`${options.paths.scss}/bundle.scss`)
    .pipe(sass().on('error', sass.logError))
    .pipe(postcss([tailwindcss(options.config.tailwindjs)]))
    .pipe(
      purgecss({
        content: ["./*.php", "./templates/**/*.twig", "./js/**/*.js"],
        defaultExtractor: (content) => {
          const broadMatches = content.match(/[^<>"'`\s]*[^<>"'`\s:]/g) || [];
          const innerMatches =
            content.match(/[^<>"'`\s.()]*[^<>"'`\s.():]/g) || [];
          return broadMatches.concat(innerMatches);
        },
      })
    )
    .pipe(cleanCSS({ compatibility: "ie8" }))
    .pipe(concat({ path: 'bundle.css'}))
    .pipe(dest("./build/css"));
}

// Production: AOS CSS (no PurgeCSS to preserve animation classes)  
function prodAOSStyles(){
  return src(`${options.paths.scss}/aos-frontend.scss`)
    .pipe(sass().on('error', sass.logError))
    .pipe(cleanCSS({ compatibility: "ie8" }))
    .pipe(concat({ path: 'aos.css'}))
    .pipe(dest("./build/css"));
}

// Production: JavaScript with minification
function prodScripts(){
  return src([
    `${options.paths.js}/aos.min.js`,
    `${options.paths.js}/swiper.min.js`,
    `${options.paths.js}/easePaginate.js`,
    `${options.paths.js}/bundle.js`
  ])
  .pipe(concat({ path: 'bundle.min.js'}))
  .pipe(uglify())
  .pipe(dest("./build/js"));
}

// Production: Copy Images with optimization
function prodImages(){
  return src("./images/**/*").pipe(imagemin()).pipe(dest("./build/images"));
}

// Production: Copy Includes
function prodIncludes(){
  return src("./core_js/**/*").pipe(dest("./build/core_js"));
}

// Production: Copy Fonts
function prodFonts(){
  return src("./fonts/**/*").pipe(dest("./build/fonts"));
}

// Production: Copy Templates
function prodTemplates(){
  return src(`${options.paths.templates}/**/*`).pipe(dest("./build/templates"));
}

// Production: Copy Theme Files
function prodThemeFiles(){
  return src([`./*.{php,css,png}`, `!gulpfile.js`, `!package*.json`, `!tailwind.config.js`, `!composer.json`, `!README.md`]).pipe(dest("./build"));
}

function buildFinish(done){
  console.log("\n\t" + logSymbols.info,`Production build is complete. Files are located at ./build\n`);
  done();
}

// EXPORT TASKS ////////////////////////////////////////////////
exports.css = devStyles;
exports.aos = devAOSStyles;  
exports.js = devScripts;
exports.clean = parallel(cleanCSSBundle, cleanAOSBundle, cleanJSBundle);

// Development workflow
exports.default = series(
  parallel(devStyles, devAOSStyles, devScripts, devImages, devIncludes, devFonts), // Build all assets in parallel
  livePreview, // Live Preview Build
  watchFiles // Watch for Live Changes
);

// Build workflow (no live preview)
exports.build = series(
  parallel(devStyles, devAOSStyles, devScripts, devImages, devIncludes, devFonts) // Build all assets
);

// Production workflow with PurgeCSS and minification
exports.prod = series(
  prodClean, // Clean Build Folder  
  parallel(prodStyles, prodAOSStyles, prodScripts, prodImages, prodIncludes, prodFonts, prodTemplates, prodThemeFiles), // Run All tasks in parallel
  buildFinish
);