# Skrj (Scry)

**Skrj** (pronounced *Scry*) is the multi-language contract compiler for the **Ultrst-Armada** ecosystem. It consumes KrnlJS JSON manifests and generates type-safe library bindings for various languages.

## Project Structure
- **/SkrjCpp**: C++ header generator for microcontrollers and embedded systems.
- **/SkrjRust**: (Upcoming) Rust library generator.
- **/SkrjGo**: (Upcoming) Go package generator.

## Usage
Currently, Skrj supports generating C++ headers from a live KrnlJS system manifest.

```bash
cd SkrjCpp
node bin/skrj-cpp.js <manifest-url> <output-file.h>
```

## Objective
The goal of Skrj is to ensure that every language in the swarm adheres to the same Zod-defined source of truth, enabling seamless RPC and P2P communication across heterogeneous hardware.
