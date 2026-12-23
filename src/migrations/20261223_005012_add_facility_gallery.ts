import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_facility_gallery_items_category" AS ENUM('sale', 'korytarz', 'zaplecze');
  CREATE TYPE "public"."enum__pages_v_blocks_facility_gallery_items_category" AS ENUM('sale', 'korytarz', 'zaplecze');
  CREATE TABLE "pages_blocks_events_archive" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar DEFAULT 'Kolaże z zajęć, świąt i spotkań. Kliknij, aby zobaczyć wydarzenie.',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_facility_gallery_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"category" "enum_pages_blocks_facility_gallery_items_category" DEFAULT 'sale',
  	"large" boolean DEFAULT false
  );
  
  CREATE TABLE "pages_blocks_facility_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar DEFAULT 'Wybierz miejsce, a potem kliknij zdjęcie, aby je powiększyć.',
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_events_archive" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar DEFAULT 'Kolaże z zajęć, świąt i spotkań. Kliknij, aby zobaczyć wydarzenie.',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_facility_gallery_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"category" "enum__pages_v_blocks_facility_gallery_items_category" DEFAULT 'sale',
  	"large" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_facility_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar DEFAULT 'Wybierz miejsce, a potem kliknij zdjęcie, aby je powiększyć.',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  ALTER TABLE "pages_blocks_events_archive" ADD CONSTRAINT "pages_blocks_events_archive_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_facility_gallery_items" ADD CONSTRAINT "pages_blocks_facility_gallery_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_facility_gallery_items" ADD CONSTRAINT "pages_blocks_facility_gallery_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_facility_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_facility_gallery" ADD CONSTRAINT "pages_blocks_facility_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_events_archive" ADD CONSTRAINT "_pages_v_blocks_events_archive_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_facility_gallery_items" ADD CONSTRAINT "_pages_v_blocks_facility_gallery_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_facility_gallery_items" ADD CONSTRAINT "_pages_v_blocks_facility_gallery_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_facility_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_facility_gallery" ADD CONSTRAINT "_pages_v_blocks_facility_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_events_archive_order_idx" ON "pages_blocks_events_archive" USING btree ("_order");
  CREATE INDEX "pages_blocks_events_archive_parent_id_idx" ON "pages_blocks_events_archive" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_events_archive_path_idx" ON "pages_blocks_events_archive" USING btree ("_path");
  CREATE INDEX "pages_blocks_facility_gallery_items_order_idx" ON "pages_blocks_facility_gallery_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_facility_gallery_items_parent_id_idx" ON "pages_blocks_facility_gallery_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_facility_gallery_items_image_idx" ON "pages_blocks_facility_gallery_items" USING btree ("image_id");
  CREATE INDEX "pages_blocks_facility_gallery_order_idx" ON "pages_blocks_facility_gallery" USING btree ("_order");
  CREATE INDEX "pages_blocks_facility_gallery_parent_id_idx" ON "pages_blocks_facility_gallery" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_facility_gallery_path_idx" ON "pages_blocks_facility_gallery" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_events_archive_order_idx" ON "_pages_v_blocks_events_archive" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_events_archive_parent_id_idx" ON "_pages_v_blocks_events_archive" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_events_archive_path_idx" ON "_pages_v_blocks_events_archive" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_facility_gallery_items_order_idx" ON "_pages_v_blocks_facility_gallery_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_facility_gallery_items_parent_id_idx" ON "_pages_v_blocks_facility_gallery_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_facility_gallery_items_image_idx" ON "_pages_v_blocks_facility_gallery_items" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_facility_gallery_order_idx" ON "_pages_v_blocks_facility_gallery" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_facility_gallery_parent_id_idx" ON "_pages_v_blocks_facility_gallery" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_facility_gallery_path_idx" ON "_pages_v_blocks_facility_gallery" USING btree ("_path");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_blocks_events_archive" CASCADE;
  DROP TABLE "pages_blocks_facility_gallery_items" CASCADE;
  DROP TABLE "pages_blocks_facility_gallery" CASCADE;
  DROP TABLE "_pages_v_blocks_events_archive" CASCADE;
  DROP TABLE "_pages_v_blocks_facility_gallery_items" CASCADE;
  DROP TABLE "_pages_v_blocks_facility_gallery" CASCADE;
  DROP TYPE "public"."enum_pages_blocks_facility_gallery_items_category";
  DROP TYPE "public"."enum__pages_v_blocks_facility_gallery_items_category";`)
}
