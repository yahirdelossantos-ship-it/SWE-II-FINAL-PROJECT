import {
	randomBytes,
	scrypt as nodeScrypt,
	timingSafeEqual,
} from "node:crypto";
import { promisify } from "node:util";

const scrypt = promisify(nodeScrypt);
const HASH_PREFIX = "scrypt";
const KEY_LENGTH = 64;

export function isHashedAccessKey(value: string): boolean {
	return value.startsWith(`${HASH_PREFIX}$`);
}

/** Guarda juntos el algoritmo, la sal aleatoria y el valor derivado para verificar la clave. */
export async function hashAccessKey(accessKey: string): Promise<string> {
	const salt = randomBytes(16);
	const derivedKey = (await scrypt(accessKey, salt, KEY_LENGTH)) as Buffer;

	return [
		HASH_PREFIX,
		salt.toString("base64url"),
		derivedKey.toString("base64url"),
	].join("$");
}

export async function verifyAccessKey(
	accessKey: string,
	storedValue: string,
): Promise<boolean> {
	if (!isHashedAccessKey(storedValue)) {
		return false;
	}

	const [, saltValue, hashValue] = storedValue.split("$");
	if (!saltValue || !hashValue) {
		return false;
	}

	try {
		const salt = Buffer.from(saltValue, "base64url");
		const storedHash = Buffer.from(hashValue, "base64url");
		const derivedKey = (await scrypt(
			accessKey,
			salt,
			storedHash.length,
		)) as Buffer;

		return (
			derivedKey.length === storedHash.length &&
			timingSafeEqual(derivedKey, storedHash)
		);
	} catch {
		return false;
	}
}
