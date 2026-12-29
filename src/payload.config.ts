import path from "path";
import { fileURLToPath } from "url";

import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { zhTw } from "@payloadcms/translations/languages/zhTw";
import { buildConfig } from "payload";
import sharp from "sharp";

import { Comics } from "./collections/Comics";
import { Media } from "./collections/Media";
import { MemoryPhotos } from "./collections/MemoryPhotos";
import { Posts } from "./collections/Posts";
import { Users } from "./collections/Users";
import { Videos } from "./collections/Videos";
import { HomeImages } from "./globals/HomeImages";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    meta: {
      titleSuffix: " · 蔚藍天際後台",
    },
  },
  collections: [MemoryPhotos, Comics, Videos, Posts, Media, Users],
  globals: [HomeImages],
  editor: lexicalEditor(),
  // 後台介面使用繁體中文
  i18n: {
    supportedLanguages: { "zh-TW": zhTw },
    fallbackLanguage: "zh-TW",
  },
  secret: process.env.PAYLOAD_SECRET || "",
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URI || "",
    },
  }),
  graphQL: {
    disable: true,
  },
  sharp,
});
