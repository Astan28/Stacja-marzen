import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "pages_blocks_documents_list_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"file_id" integer
  );
  
  CREATE TABLE "pages_blocks_documents_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar DEFAULT 'Dokumenty i formularze dla rodziców w jednym miejscu.',
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_documents_list_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"file_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_documents_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar DEFAULT 'Dokumenty i formularze dla rodziców w jednym miejscu.',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"prefix" varchar DEFAULT 'documents',
  	"_objectkey" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "documents_id" integer;
  ALTER TABLE "pages_blocks_documents_list_items" ADD CONSTRAINT "pages_blocks_documents_list_items_file_id_documents_id_fk" FOREIGN KEY ("file_id") REFERENCES "public"."documents"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_documents_list_items" ADD CONSTRAINT "pages_blocks_documents_list_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_documents_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_documents_list" ADD CONSTRAINT "pages_blocks_documents_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_documents_list_items" ADD CONSTRAINT "_pages_v_blocks_documents_list_items_file_id_documents_id_fk" FOREIGN KEY ("file_id") REFERENCES "public"."documents"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_documents_list_items" ADD CONSTRAINT "_pages_v_blocks_documents_list_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_documents_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_documents_list" ADD CONSTRAINT "_pages_v_blocks_documents_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_documents_list_items_order_idx" ON "pages_blocks_documents_list_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_documents_list_items_parent_id_idx" ON "pages_blocks_documents_list_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_documents_list_items_file_idx" ON "pages_blocks_documents_list_items" USING btree ("file_id");
  CREATE INDEX "pages_blocks_documents_list_order_idx" ON "pages_blocks_documents_list" USING btree ("_order");
  CREATE INDEX "pages_blocks_documents_list_parent_id_idx" ON "pages_blocks_documents_list" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_documents_list_path_idx" ON "pages_blocks_documents_list" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_documents_list_items_order_idx" ON "_pages_v_blocks_documents_list_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_documents_list_items_parent_id_idx" ON "_pages_v_blocks_documents_list_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_documents_list_items_file_idx" ON "_pages_v_blocks_documents_list_items" USING btree ("file_id");
  CREATE INDEX "_pages_v_blocks_documents_list_order_idx" ON "_pages_v_blocks_documents_list" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_documents_list_parent_id_idx" ON "_pages_v_blocks_documents_list" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_documents_list_path_idx" ON "_pages_v_blocks_documents_list" USING btree ("_path");
  CREATE INDEX "documents_updated_at_idx" ON "documents" USING btree ("updated_at");
  CREATE INDEX "documents_created_at_idx" ON "documents" USING btree ("created_at");
  CREATE UNIQUE INDEX "documents_filename_idx" ON "documents" USING btree ("filename");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_documents_fk" FOREIGN KEY ("documents_id") REFERENCES "public"."documents"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_documents_id_idx" ON "payload_locked_documents_rels" USING btree ("documents_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_documents_list_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_documents_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_documents_list_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_documents_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "documents" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "pages_blocks_documents_list_items" CASCADE;
  DROP TABLE "pages_blocks_documents_list" CASCADE;
  DROP TABLE "_pages_v_blocks_documents_list_items" CASCADE;
  DROP TABLE "_pages_v_blocks_documents_list" CASCADE;
  DROP TABLE "documents" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_documents_fk";
  
  DROP INDEX "payload_locked_documents_rels_documents_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "documents_id";`)
}
