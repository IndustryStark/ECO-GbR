import * as fs from 'fs';
import * as path from 'path';
const rawPath = path.join(process.cwd(), 'products_raw.txt');
const catalogPath = path.join(process.cwd(), 'content', 'catalog.ts');
const rawText = fs.readFileSync(rawPath, 'utf-8');
const lines = rawText.split('\n').map(l => l.trim()).filter(l => l.length > 0);
function generateSlug(str) {
    return str.toLowerCase()
        .replace(/[öÖ]/g, 'oe')
        .replace(/[üÜ]/g, 'ue')
        .replace(/[äÄ]/g, 'ae')
        .replace(/[ß]/g, 'ss')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
}
function guessCategory(name) {
    const n = name.toLowerCase();
    // Verpackung
    if (n.includes('alu') && (n.includes('schal') || n.includes('deckel')))
        return 'alu-schalen';
    if (n.includes('becher') && (n.includes('kaffee') || n.includes('drink') || n.includes('smoothie') || n.includes('eis')))
        return 'becher';
    if (n.includes('feinkostbecher') || n.includes('saucenbecher') || n.includes('suppenbecher'))
        return 'verpackungsbecher';
    if (n.includes('folie') || n.includes('backpapier') || n.includes('pergament'))
        return 'folien';
    if (n.includes('menübox') || n.includes('lunchbox') || n.includes('dinner-box') || n.includes('asia box') || n.includes('dönerbox'))
        return 'menue-boxen';
    if (n.includes('pizzakarton'))
        return 'pizzakarton';
    if (n.includes('beutel') && !n.includes('tee'))
        return 'plastik-beutel';
    if (n.includes('teller') || n.includes('gabel') || n.includes('messer') || n.includes('löffel') || n.includes('rührer') || n.includes('zahnstocher'))
        return 'pop-teller';
    if (n.includes('salatbox') || n.includes('salatschale') || n.includes('bowl'))
        return 'salat-boxen';
    if (n.includes('tragetasche') || n.includes('hemdchen'))
        return 'tragetaschen';
    if (n.includes('serviette') || n.includes('deckel') || n.includes('schale') || n.includes('box') || n.includes('karton') || n.includes('verpackung') || n.includes('rolle') || n.includes('strohhalm'))
        return 'verpackungsbecher';
    // Lebensmittel & Getränke
    if (n.includes('wasser') || n.includes('cola') || n.includes('gazoz') || n.includes('saft') || n.includes('eistee') || n.includes('tea') || n.includes('redbull') || n.includes('schorle') || n.includes('getränk') || n.includes('energy') || n.includes('moloko'))
        return 'getraenke';
    if (n.includes('yogurt') || n.includes('joghurt') || n.includes('ayran') || n.includes('sahne') || n.includes('butter') || n.includes('milch'))
        return 'milchprodukte';
    if (n.includes('käse') || n.includes('peynir') || n.includes('mozzarella') || n.includes('kashkaval') || n.includes('edamer') || n.includes('gouda') || n.includes('feta') || n.includes('hellim'))
        return 'kaese';
    if (n.includes('tursu') || n.includes('salca') || n.includes('ajvar') || n.includes('konserve') || n.includes('tomatenmark') || n.includes('ketchup') || n.includes('mayo') || n.includes('senf') || n.includes('haslama') || n.includes('oliven') || n.includes('zeytin') || n.includes('artischock') || n.includes('kappari') || n.includes('jalap') || n.includes('ananas') || n.includes('thunfisch'))
        return 'konserven';
    if (n.includes('pommes') || n.includes('frites') || n.includes('tk') || n.includes('nugget') || n.includes('falafel') || n.includes('finger') || n.includes('calamari') || n.includes('shrimp'))
        return 'tiefkuehlware';
    if (n.includes('sucuk') || n.includes('sosis') || n.includes('salami') || n.includes('pastirma') || n.includes('hähnchen') || n.includes('tavuk') || n.includes('rinder') || n.includes('fleisch') || n.includes('puten') || n.includes('cevapcici') || n.includes('burger'))
        return 'fleischprodukte';
    if (n.includes('mehl') || n.includes('pirinc') || n.includes('reis') || n.includes('bulgur') || n.includes('mercimek') || n.includes('nohut') || n.includes('fasülye') || n.includes('tee') || n.includes('cay') || n.includes('gewürz') || n.includes('salz') || n.includes('öl') || n.includes('yag') || n.includes('zucker') || n.includes('pulbiber') || n.includes('pfeffer'))
        return 'trockenware';
    // Default to trockenware if it sounds like food, or something else
    if (n.includes('apfel') || n.includes('banane') || n.includes('gemüse') || n.includes('zwiebel') || n.includes('kartoffel'))
        return 'trockenware';
    return 'trockenware'; // Fallback
}
function parseLine(line) {
    // Try to find a unit pattern like "12x400g" or "10 kg" or "500 ml" or "250 stk" or "100 stück" at the end of the line ideally
    let unit = 'Stück';
    let name = line;
    const unitRegex = /\b(\d+\s*x\s*\d+\s*[a-zA-Z]+|\d+\s*(?:kg|gr?|l|ml|cc|stk|stück|er|oz|my|m|cm|mm|pack|rollen|blatt))\b/gi;
    const matches = Array.from(line.matchAll(unitRegex));
    if (matches.length > 0) {
        // take the last match as unit
        const lastMatch = matches[matches.length - 1];
        unit = lastMatch[0];
        name = line.replace(lastMatch[0], '').trim();
        // cleanup trailing hyphens or commas
        name = name.replace(/[-,\/]+$/, '').trim();
    }
    else if (line.toLowerCase().includes('pfand')) {
        unit = 'Kiste/Flasche';
    }
    const slug = generateSlug(line); // slug from full line to ensure uniqueness
    const categorySlug = guessCategory(line);
    return { slug, name, unit, categorySlug };
}
const parsedProducts = lines.map(parseLine);
// Read the catalog file to inject it
let catalogContent = fs.readFileSync(catalogPath, 'utf-8');
// The products are defined in `export const products: readonly Product[] = [`
// We will replace the entire array.
const startIdx = catalogContent.indexOf('export const products: readonly Product[] = [');
const endIdx = catalogContent.indexOf(']', startIdx);
if (startIdx !== -1 && endIdx !== -1) {
    let newProductsCode = 'export const products: readonly Product[] = [\n';
    for (const p of parsedProducts) {
        newProductsCode += `  { slug: '${p.slug}', name: '${p.name.replace(/'/g, "\\'")}', categorySlug: '${p.categorySlug}', unit: '${p.unit}' },\n`;
    }
    newProductsCode += ']';
    const newCatalogContent = catalogContent.substring(0, startIdx) + newProductsCode + catalogContent.substring(endIdx + 1);
    fs.writeFileSync(catalogPath, newCatalogContent);
    console.log(`Updated catalog.ts with ${parsedProducts.length} products.`);
}
else {
    console.error("Could not find products array in catalog.ts");
}
