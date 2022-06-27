import { crypto, ipfs, json, JSONValue } from '@graphprotocol/graph-ts'
import { ByteArray } from '@graphprotocol/graph-ts';

/**
 * Returns keccak256 of array after elements are joined by '-'
 * @param Array<String>
 * @returns keccak256
 */
export function generateID(array: Array<string>): string {
  return crypto.keccak256(
    ByteArray.fromHexString(array.join('-'))
  ).toBase58();
}

/**
 * Returns metaPtr data based on protocol and pointer
 * @param protocol { number }
 * @param pointer { string }
 * @returns JSONValue
 */
export function fetchMetaPtrData(protocol: number , pointer: string) : JSONValue | null {

  let metaPtrData: JSONValue;
  if (protocol == 1) {
    const ipfsData = ipfs.cat(pointer);

    if (!ipfsData) return null;
    
    metaPtrData = json.fromBytes(ipfsData);
    return metaPtrData;
  }

  return null;
}