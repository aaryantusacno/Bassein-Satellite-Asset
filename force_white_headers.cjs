const fs = require('fs');

let appTsx = fs.readFileSync('src/app/App.tsx', 'utf8');

// Add a custom class 'force-white-header' to headers and replace text-white
appTsx = appTsx.replace(
  /text-white bg-([a-z]+)-900\/90/g,
  `text-white force-white-header bg-$1-900/90`
);

appTsx = appTsx.replace(
  /text-white mb-0">([a-zA-Z\s]+)<\/h3>/g,
  `text-white force-white-header mb-0">$1</h3>`
);

// Also for Top Stories header
appTsx = appTsx.replace(
  /<h2 className="text-xl font-bold text-white">Top Stories<\/h2>/g,
  `<h2 className="text-xl font-bold text-white force-white-header">Top Stories</h2>`
);

// Now inject the CSS rule into the style block
if (!appTsx.includes('.force-white-header')) {
  appTsx = appTsx.replace(
    /\/\* Light Mode CSS Overrides \*\//,
    `/* Light Mode CSS Overrides */\n          .light-theme .force-white-header { color: #ffffff !important; }`
  );
}

fs.writeFileSync('src/app/App.tsx', appTsx);
console.log('App.tsx updated to force white headers');
