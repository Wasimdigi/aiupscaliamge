
export interface ImageDetails {
    base64: string; // The raw base64 string
    base64DataUrl: string; // The base64 string prefixed for use in `src`
    mimeType: string;
    width: number;
    height: number;
}

export const fileToBase64 = (file: File): Promise<ImageDetails> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => {
            const result = reader.result as string;
            const img = new Image();
            img.src = result;
            img.onload = () => {
                 const [header, base64] = result.split(",", 2);
                 if(!base64){
                    return reject(new Error("Invalid image format"));
                 }
                resolve({
                    base64,
                    base64DataUrl: result,
                    mimeType: file.type,
                    width: img.width,
                    height: img.height,
                });
            };
            img.onerror = (error) => reject(error);
        };
        reader.onerror = (error) => reject(error);
    });
};
