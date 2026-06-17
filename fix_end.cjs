const fs = require('fs');
let code = fs.readFileSync('src/app/App.tsx', 'utf8');

// Fix the mess at the bottom of the grid
const badText = `        </div>
        )}
      </main>
        </div>
      </main>`;

const goodText = `        </div>
        </div>
        )}
      </main>`;

code = code.replace(badText, goodText);

fs.writeFileSync('src/app/App.tsx', code);
console.log('Fixed tags');
