import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { RAIZ } from "./lib/c3.mjs";
import { normalizarNombre, coleccionDe, LARGO_MAX_NOMBRE } from "../scripts/album.js";

function conAlmacen(datos, fn)
{
	const previo = globalThis.localStorage;
	globalThis.localStorage = { getItem: clave => datos[clave] ?? null, setItem() {} };
	try { return fn(); }
	finally { globalThis.localStorage = previo; }
}

test("el nombre del jugador se limpia de caracteres invisibles y se recorta", () => {
	assert.equal(normalizarNombre("  Ana\u0000\u202E  María\n "), "Ana María");
	assert.equal(normalizarNombre("x".repeat(500)).length, LARGO_MAX_NOMBRE);
	assert.equal(normalizarNombre(null), "");
});

test("un álbum corrupto o manipulado en localStorage no rompe el juego", () => {
	const clave = "fauna_album_ana";
	for (const raw of ["{no es json", "{\"a\":1}", "123", "\"texto\"", "null"])
		assert.deepEqual([...conAlmacen({ [clave]: raw }, () => coleccionDe("Ana"))], [], raw);

	const mezclado = JSON.stringify(["puna_vicuna", 7, { x: 1 }, null, "y".repeat(1000)]);
	assert.deepEqual([...conAlmacen({ [clave]: mezclado }, () => coleccionDe("Ana"))], ["puna_vicuna"]);
});

test("el workflow de tests usa permisos mínimos y acciones fijadas por SHA", () => {
	const wf = readFileSync(join(RAIZ, ".github/workflows/test.yml"), "utf8");
	assert.match(wf, /^permissions:\n  contents: read$/m);
	for (const [, ref] of wf.matchAll(/uses:\s*\S+@(\S+)/g))
		assert.match(ref, /^[0-9a-f]{40}$/, `acción sin fijar: ${ref}`);
});
