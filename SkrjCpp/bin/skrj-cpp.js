#!/usr/bin/env node
import { SkrjCpp } from '../src/generator.js';
import path from 'path';

const args = process.argv.slice(2);
if (args.length < 2) {
    console.log("Usage: skrj-cpp <manifest-url-or-file> <output-header-file>");
    process.exit(1);
}

const input = args[0];
const output = path.resolve(args[1]);

const skrj = new SkrjCpp();

if (input.startsWith('http')) {
    skrj.generateFromUrl(input, output).catch(err => {
        console.error("Generation failed:", err.message);
        process.exit(1);
    });
} else {
    // Local file support
    try {
        const manifest = JSON.parse(fs.readFileSync(input, 'utf8'));
        skrj.generate(manifest, output);
    } catch (err) {
        console.error("Local generation failed:", err.message);
        process.exit(1);
    }
}
