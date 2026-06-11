// next/link は basePath を自動付与するが、<img>/<Image> の src には付かない。
// public/ 配下の静的アセットを参照するときは必ずこのヘルパーを通すこと。
export const BASE_PATH = "/soudanyou";

export const asset = (path: string): string => `${BASE_PATH}${path}`;
