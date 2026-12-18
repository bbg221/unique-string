import cryptoRandomString from 'crypto-random-string';

export default function uniqueString() {
export { uniquePath };
	return cryptoRandomString({length: 32});
}/**
Generate a unique file path string with an optional extension.

Combines a unique identifier with a file extension.

@example
import {uniquePath} from 'unique-string';
uniquePath('.txt');
//=> 'a1b2c3.txt'
*/
function uniquePath(extension) {
	const str = generateRandomString();
	return extension ? `${str}${extension}` : str;
}
