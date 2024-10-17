// base64.ts

export class Base64 {
    // Encode a string to Base64
    static encode(str: string): string {
        const bytes = new TextEncoder().encode(str);
        let binaryString = '';
        bytes.forEach(byte => {
            binaryString += String.fromCharCode(byte);
        });
        return btoa(binaryString);
    }

    // Decode a Base64 string to a regular string
    static decode(base64: string): string {
        const binaryString = atob(base64);
        const byteNumbers = new Uint8Array(binaryString.length);
        
        for (let i = 0; i < binaryString.length; i++) {
            byteNumbers[i] = binaryString.charCodeAt(i);
        }
        
        return new TextDecoder().decode(byteNumbers);
    }
}
