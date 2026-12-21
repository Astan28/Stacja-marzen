import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_birthday_offer_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_birthday_offer_cta_type" AS ENUM('reference', 'custom');
  CREATE TABLE "pages_blocks_birthday_offer_includes" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_birthday_offer_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_birthday_offer" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"tagline" varchar,
  	"intro" varchar,
  	"intro_extra" varchar,
  	"intro_note" varchar,
  	"includes_heading" varchar,
  	"steps_heading" varchar,
  	"cta_label" varchar,
  	"cta_type" "enum_pages_blocks_birthday_offer_cta_type" DEFAULT 'reference',
  	"cta_new_tab" boolean,
  	"cta_reference_id" integer,
  	"cta_url" varchar,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_birthday_offer_includes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_birthday_offer_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_birthday_offer" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"tagline" varchar,
  	"intro" varchar,
  	"intro_extra" varchar,
  	"intro_note" varchar,
  	"includes_heading" varchar,
  	"steps_heading" varchar,
  	"cta_label" varchar,
  	"cta_type" "enum__pages_v_blocks_birthday_offer_cta_type" DEFAULT 'reference',
  	"cta_new_tab" boolean,
  	"cta_reference_id" integer,
  	"cta_url" varchar,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  ALTER TABLE "pages_blocks_birthday_offer_includes" ADD CONSTRAINT "pages_blocks_birthday_offer_includes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_birthday_offer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_birthday_offer_steps" ADD CONSTRAINT "pages_blocks_birthday_offer_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_birthday_offer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_birthday_offer" ADD CONSTRAINT "pages_blocks_birthday_offer_cta_reference_id_pages_id_fk" FOREIGN KEY ("cta_reference_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_birthday_offer" ADD CONSTRAINT "pages_blocks_birthday_offer_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_birthday_offer_includes" ADD CONSTRAINT "_pages_v_blocks_birthday_offer_includes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_birthday_offer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_birthday_offer_steps" ADD CONSTRAINT "_pages_v_blocks_birthday_offer_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_birthday_offer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_birthday_offer" ADD CONSTRAINT "_pages_v_blocks_birthday_offer_cta_reference_id_pages_id_fk" FOREIGN KEY ("cta_reference_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_birthday_offer" ADD CONSTRAINT "_pages_v_blocks_birthday_offer_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_birthday_offer_includes_order_idx" ON "pages_blocks_birthday_offer_includes" USING btree ("_order");
  CREATE INDEX "pages_blocks_birthday_offer_includes_parent_id_idx" ON "pages_blocks_birthday_offer_includes" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_birthday_offer_steps_order_idx" ON "pages_blocks_birthday_offer_steps" USING btree ("_order");
  CREATE INDEX "pages_blocks_birthday_offer_steps_parent_id_idx" ON "pages_blocks_birthday_offer_steps" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_birthday_offer_order_idx" ON "pages_blocks_birthday_offer" USING btree ("_order");
  CREATE INDEX "pages_blocks_birthday_offer_parent_id_idx" ON "pages_blocks_birthday_offer" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_birthday_offer_path_idx" ON "pages_blocks_birthday_offer" USING btree ("_path");
  CREATE INDEX "pages_blocks_birthday_offer_cta_cta_reference_idx" ON "pages_blocks_birthday_offer" USING btree ("cta_reference_id");
  CREATE INDEX "_pages_v_blocks_birthday_offer_includes_order_idx" ON "_pages_v_blocks_birthday_offer_includes" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_birthday_offer_includes_parent_id_idx" ON "_pages_v_blocks_birthday_offer_includes" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_birthday_offer_steps_order_idx" ON "_pages_v_blocks_birthday_offer_steps" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_birthday_offer_steps_parent_id_idx" ON "_pages_v_blocks_birthday_offer_steps" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_birthday_offer_order_idx" ON "_pages_v_blocks_birthday_offer" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_birthday_offer_parent_id_idx" ON "_pages_v_blocks_birthday_offer" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_birthday_offer_path_idx" ON "_pages_v_blocks_birthday_offer" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_birthday_offer_cta_cta_reference_idx" ON "_pages_v_blocks_birthday_offer" USING btree ("cta_reference_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_blocks_birthday_offer_includes" CASCADE;
  DROP TABLE "pages_blocks_birthday_offer_steps" CASCADE;
  DROP TABLE "pages_blocks_birthday_offer" CASCADE;
  DROP TABLE "_pages_v_blocks_birthday_offer_includes" CASCADE;
  DROP TABLE "_pages_v_blocks_birthday_offer_steps" CASCADE;
  DROP TABLE "_pages_v_blocks_birthday_offer" CASCADE;
  DROP TYPE "public"."enum_pages_blocks_birthday_offer_cta_type";
  DROP TYPE "public"."enum__pages_v_blocks_birthday_offer_cta_type";`)
}
