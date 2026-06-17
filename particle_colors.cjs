const fs = require('fs');

let code = fs.readFileSync('src/app/components/ParticleBackground.tsx', 'utf8');

// Update NetworkInfrastructure signature
code = code.replace(
  /function NetworkInfrastructure\(\) \{/g,
  'function NetworkInfrastructure({ isLightMode }: { isLightMode: boolean }) {'
);

// Pass isLightMode
code = code.replace(
  /<NetworkInfrastructure \/>/g,
  '<NetworkInfrastructure isLightMode={isLightMode} />'
);

// Update colors inside NetworkInfrastructure
// pointsMaterial color={COLORS.glow} -> color={isLightMode ? '#00008B' : COLORS.glow}
code = code.replace(
  /<pointsMaterial color=\{COLORS\.glow\} size=\{0\.25\} transparent opacity=\{1\} sizeAttenuation \/>/g,
  '<pointsMaterial color={isLightMode ? "#00008B" : COLORS.glow} size={0.3} transparent opacity={1} sizeAttenuation />'
);

// lineBasicMaterial color={COLORS.cyan} -> color={isLightMode ? '#000000' : COLORS.cyan}
code = code.replace(
  /<lineBasicMaterial color=\{COLORS\.cyan\} transparent opacity=\{0\.6\} blending=\{THREE\.AdditiveBlending\} \/>/g,
  '<lineBasicMaterial color={isLightMode ? "#000000" : COLORS.cyan} transparent opacity={isLightMode ? 0.3 : 0.6} blending={THREE.AdditiveBlending} />'
);

fs.writeFileSync('src/app/components/ParticleBackground.tsx', code);
console.log('ParticleBackground.tsx updated for light mode colors');
