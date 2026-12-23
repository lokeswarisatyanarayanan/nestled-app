const ID_CHARACTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
const ID_LENGTH = 20;

export function createDocumentId(): string {
  let id = '';
  for (let index = 0; index < ID_LENGTH; index += 1) {
    id += ID_CHARACTERS.charAt(Math.floor(Math.random() * ID_CHARACTERS.length));
  }
  return id;
}
