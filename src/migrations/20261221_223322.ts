import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_adaptation_guide_steps_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_pricing_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_adaptation_guide_steps_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_pricing_cta_type" AS ENUM('reference', 'custom');
  CREATE TABLE "pages_blocks_reviews_carousel" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"rating_summary" varchar,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_contact_info" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"description" varchar,
  	"show_map" boolean DEFAULT true,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_adaptation_guide_sections" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"body" varchar
  );
  
  CREATE TABLE "pages_blocks_adaptation_guide_tips" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_adaptation_guide_schedule_days" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_adaptation_guide_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"link_label" varchar,
  	"link_type" "enum_pages_blocks_adaptation_guide_steps_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_reference_id" integer,
  	"link_url" varchar
  );
  
  CREATE TABLE "pages_blocks_adaptation_guide" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"intro_note" varchar,
  	"tips_heading" varchar,
  	"schedule_heading" varchar,
  	"schedule_note" varchar,
  	"steps_heading" varchar,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_pricing_price_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"price" varchar,
  	"highlighted" boolean
  );
  
  CREATE TABLE "pages_blocks_pricing_diets" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"price" varchar
  );
  
  CREATE TABLE "pages_blocks_pricing_subsidies" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"amount" varchar,
  	"label" varchar
  );
  
  CREATE TABLE "pages_blocks_pricing" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"diets_heading" varchar,
  	"diets_intro" varchar,
  	"subsidies_heading" varchar,
  	"subsidies_intro" varchar,
  	"subsidies_note" varchar,
  	"footnote" varchar,
  	"cta_label" varchar,
  	"cta_type" "enum_pages_blocks_pricing_cta_type" DEFAULT 'reference',
  	"cta_new_tab" boolean,
  	"cta_reference_id" integer,
  	"cta_url" varchar,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_reviews_carousel" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"rating_summary" varchar,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_contact_info" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"description" varchar,
  	"show_map" boolean DEFAULT true,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_adaptation_guide_sections" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"body" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_adaptation_guide_tips" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_adaptation_guide_schedule_days" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_adaptation_guide_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"link_label" varchar,
  	"link_type" "enum__pages_v_blocks_adaptation_guide_steps_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_reference_id" integer,
  	"link_url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_adaptation_guide" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"intro_note" varchar,
  	"tips_heading" varchar,
  	"schedule_heading" varchar,
  	"schedule_note" varchar,
  	"steps_heading" varchar,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_pricing_price_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"price" varchar,
  	"highlighted" boolean,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_pricing_diets" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"price" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_pricing_subsidies" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"amount" varchar,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_pricing" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"diets_heading" varchar,
  	"diets_intro" varchar,
  	"subsidies_heading" varchar,
  	"subsidies_intro" varchar,
  	"subsidies_note" varchar,
  	"footnote" varchar,
  	"cta_label" varchar,
  	"cta_type" "enum__pages_v_blocks_pricing_cta_type" DEFAULT 'reference',
  	"cta_new_tab" boolean,
  	"cta_reference_id" integer,
  	"cta_url" varchar,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "forms_blocks_date" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"label" varchar,
  	"width" numeric,
  	"required" boolean,
  	"default_value" timestamp(3) with time zone,
  	"block_name" varchar
  );
  
  ALTER TABLE "pages_blocks_form_block" ADD COLUMN "eyebrow" varchar;
  ALTER TABLE "pages_blocks_form_block" ADD COLUMN "heading" varchar;
  ALTER TABLE "pages_blocks_form_block" ADD COLUMN "description" varchar;
  ALTER TABLE "pages_blocks_form_block" ADD COLUMN "anchor" varchar;
  ALTER TABLE "_pages_v_blocks_form_block" ADD COLUMN "eyebrow" varchar;
  ALTER TABLE "_pages_v_blocks_form_block" ADD COLUMN "heading" varchar;
  ALTER TABLE "_pages_v_blocks_form_block" ADD COLUMN "description" varchar;
  ALTER TABLE "_pages_v_blocks_form_block" ADD COLUMN "anchor" varchar;
  ALTER TABLE "pages_blocks_reviews_carousel" ADD CONSTRAINT "pages_blocks_reviews_carousel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_contact_info" ADD CONSTRAINT "pages_blocks_contact_info_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_adaptation_guide_sections" ADD CONSTRAINT "pages_blocks_adaptation_guide_sections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_adaptation_guide"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_adaptation_guide_tips" ADD CONSTRAINT "pages_blocks_adaptation_guide_tips_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_adaptation_guide"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_adaptation_guide_schedule_days" ADD CONSTRAINT "pages_blocks_adaptation_guide_schedule_days_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_adaptation_guide"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_adaptation_guide_steps" ADD CONSTRAINT "pages_blocks_adaptation_guide_steps_link_reference_id_pages_id_fk" FOREIGN KEY ("link_reference_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_adaptation_guide_steps" ADD CONSTRAINT "pages_blocks_adaptation_guide_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_adaptation_guide"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_adaptation_guide" ADD CONSTRAINT "pages_blocks_adaptation_guide_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_pricing_price_items" ADD CONSTRAINT "pages_blocks_pricing_price_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_pricing"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_pricing_diets" ADD CONSTRAINT "pages_blocks_pricing_diets_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_pricing"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_pricing_subsidies" ADD CONSTRAINT "pages_blocks_pricing_subsidies_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_pricing"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_pricing" ADD CONSTRAINT "pages_blocks_pricing_cta_reference_id_pages_id_fk" FOREIGN KEY ("cta_reference_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_pricing" ADD CONSTRAINT "pages_blocks_pricing_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_reviews_carousel" ADD CONSTRAINT "_pages_v_blocks_reviews_carousel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_contact_info" ADD CONSTRAINT "_pages_v_blocks_contact_info_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_adaptation_guide_sections" ADD CONSTRAINT "_pages_v_blocks_adaptation_guide_sections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_adaptation_guide"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_adaptation_guide_tips" ADD CONSTRAINT "_pages_v_blocks_adaptation_guide_tips_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_adaptation_guide"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_adaptation_guide_schedule_days" ADD CONSTRAINT "_pages_v_blocks_adaptation_guide_schedule_days_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_adaptation_guide"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_adaptation_guide_steps" ADD CONSTRAINT "_pages_v_blocks_adaptation_guide_steps_link_reference_id_pages_id_fk" FOREIGN KEY ("link_reference_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_adaptation_guide_steps" ADD CONSTRAINT "_pages_v_blocks_adaptation_guide_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_adaptation_guide"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_adaptation_guide" ADD CONSTRAINT "_pages_v_blocks_adaptation_guide_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_pricing_price_items" ADD CONSTRAINT "_pages_v_blocks_pricing_price_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_pricing"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_pricing_diets" ADD CONSTRAINT "_pages_v_blocks_pricing_diets_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_pricing"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_pricing_subsidies" ADD CONSTRAINT "_pages_v_blocks_pricing_subsidies_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_pricing"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_pricing" ADD CONSTRAINT "_pages_v_blocks_pricing_cta_reference_id_pages_id_fk" FOREIGN KEY ("cta_reference_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_pricing" ADD CONSTRAINT "_pages_v_blocks_pricing_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_date" ADD CONSTRAINT "forms_blocks_date_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_reviews_carousel_order_idx" ON "pages_blocks_reviews_carousel" USING btree ("_order");
  CREATE INDEX "pages_blocks_reviews_carousel_parent_id_idx" ON "pages_blocks_reviews_carousel" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_reviews_carousel_path_idx" ON "pages_blocks_reviews_carousel" USING btree ("_path");
  CREATE INDEX "pages_blocks_contact_info_order_idx" ON "pages_blocks_contact_info" USING btree ("_order");
  CREATE INDEX "pages_blocks_contact_info_parent_id_idx" ON "pages_blocks_contact_info" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_contact_info_path_idx" ON "pages_blocks_contact_info" USING btree ("_path");
  CREATE INDEX "pages_blocks_adaptation_guide_sections_order_idx" ON "pages_blocks_adaptation_guide_sections" USING btree ("_order");
  CREATE INDEX "pages_blocks_adaptation_guide_sections_parent_id_idx" ON "pages_blocks_adaptation_guide_sections" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_adaptation_guide_tips_order_idx" ON "pages_blocks_adaptation_guide_tips" USING btree ("_order");
  CREATE INDEX "pages_blocks_adaptation_guide_tips_parent_id_idx" ON "pages_blocks_adaptation_guide_tips" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_adaptation_guide_schedule_days_order_idx" ON "pages_blocks_adaptation_guide_schedule_days" USING btree ("_order");
  CREATE INDEX "pages_blocks_adaptation_guide_schedule_days_parent_id_idx" ON "pages_blocks_adaptation_guide_schedule_days" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_adaptation_guide_steps_order_idx" ON "pages_blocks_adaptation_guide_steps" USING btree ("_order");
  CREATE INDEX "pages_blocks_adaptation_guide_steps_parent_id_idx" ON "pages_blocks_adaptation_guide_steps" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_adaptation_guide_steps_link_link_reference_idx" ON "pages_blocks_adaptation_guide_steps" USING btree ("link_reference_id");
  CREATE INDEX "pages_blocks_adaptation_guide_order_idx" ON "pages_blocks_adaptation_guide" USING btree ("_order");
  CREATE INDEX "pages_blocks_adaptation_guide_parent_id_idx" ON "pages_blocks_adaptation_guide" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_adaptation_guide_path_idx" ON "pages_blocks_adaptation_guide" USING btree ("_path");
  CREATE INDEX "pages_blocks_pricing_price_items_order_idx" ON "pages_blocks_pricing_price_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_pricing_price_items_parent_id_idx" ON "pages_blocks_pricing_price_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_pricing_diets_order_idx" ON "pages_blocks_pricing_diets" USING btree ("_order");
  CREATE INDEX "pages_blocks_pricing_diets_parent_id_idx" ON "pages_blocks_pricing_diets" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_pricing_subsidies_order_idx" ON "pages_blocks_pricing_subsidies" USING btree ("_order");
  CREATE INDEX "pages_blocks_pricing_subsidies_parent_id_idx" ON "pages_blocks_pricing_subsidies" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_pricing_order_idx" ON "pages_blocks_pricing" USING btree ("_order");
  CREATE INDEX "pages_blocks_pricing_parent_id_idx" ON "pages_blocks_pricing" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_pricing_path_idx" ON "pages_blocks_pricing" USING btree ("_path");
  CREATE INDEX "pages_blocks_pricing_cta_cta_reference_idx" ON "pages_blocks_pricing" USING btree ("cta_reference_id");
  CREATE INDEX "_pages_v_blocks_reviews_carousel_order_idx" ON "_pages_v_blocks_reviews_carousel" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_reviews_carousel_parent_id_idx" ON "_pages_v_blocks_reviews_carousel" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_reviews_carousel_path_idx" ON "_pages_v_blocks_reviews_carousel" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_contact_info_order_idx" ON "_pages_v_blocks_contact_info" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_contact_info_parent_id_idx" ON "_pages_v_blocks_contact_info" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_contact_info_path_idx" ON "_pages_v_blocks_contact_info" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_adaptation_guide_sections_order_idx" ON "_pages_v_blocks_adaptation_guide_sections" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_adaptation_guide_sections_parent_id_idx" ON "_pages_v_blocks_adaptation_guide_sections" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_adaptation_guide_tips_order_idx" ON "_pages_v_blocks_adaptation_guide_tips" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_adaptation_guide_tips_parent_id_idx" ON "_pages_v_blocks_adaptation_guide_tips" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_adaptation_guide_schedule_days_order_idx" ON "_pages_v_blocks_adaptation_guide_schedule_days" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_adaptation_guide_schedule_days_parent_id_idx" ON "_pages_v_blocks_adaptation_guide_schedule_days" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_adaptation_guide_steps_order_idx" ON "_pages_v_blocks_adaptation_guide_steps" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_adaptation_guide_steps_parent_id_idx" ON "_pages_v_blocks_adaptation_guide_steps" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_adaptation_guide_steps_link_link_referen_idx" ON "_pages_v_blocks_adaptation_guide_steps" USING btree ("link_reference_id");
  CREATE INDEX "_pages_v_blocks_adaptation_guide_order_idx" ON "_pages_v_blocks_adaptation_guide" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_adaptation_guide_parent_id_idx" ON "_pages_v_blocks_adaptation_guide" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_adaptation_guide_path_idx" ON "_pages_v_blocks_adaptation_guide" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_pricing_price_items_order_idx" ON "_pages_v_blocks_pricing_price_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_pricing_price_items_parent_id_idx" ON "_pages_v_blocks_pricing_price_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_pricing_diets_order_idx" ON "_pages_v_blocks_pricing_diets" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_pricing_diets_parent_id_idx" ON "_pages_v_blocks_pricing_diets" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_pricing_subsidies_order_idx" ON "_pages_v_blocks_pricing_subsidies" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_pricing_subsidies_parent_id_idx" ON "_pages_v_blocks_pricing_subsidies" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_pricing_order_idx" ON "_pages_v_blocks_pricing" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_pricing_parent_id_idx" ON "_pages_v_blocks_pricing" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_pricing_path_idx" ON "_pages_v_blocks_pricing" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_pricing_cta_cta_reference_idx" ON "_pages_v_blocks_pricing" USING btree ("cta_reference_id");
  CREATE INDEX "forms_blocks_date_order_idx" ON "forms_blocks_date" USING btree ("_order");
  CREATE INDEX "forms_blocks_date_parent_id_idx" ON "forms_blocks_date" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_date_path_idx" ON "forms_blocks_date" USING btree ("_path");
  ALTER TABLE "pages_blocks_form_block" DROP COLUMN "enable_intro";
  ALTER TABLE "pages_blocks_form_block" DROP COLUMN "intro_content";
  ALTER TABLE "_pages_v_blocks_form_block" DROP COLUMN "enable_intro";
  ALTER TABLE "_pages_v_blocks_form_block" DROP COLUMN "intro_content";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_blocks_reviews_carousel" CASCADE;
  DROP TABLE "pages_blocks_contact_info" CASCADE;
  DROP TABLE "pages_blocks_adaptation_guide_sections" CASCADE;
  DROP TABLE "pages_blocks_adaptation_guide_tips" CASCADE;
  DROP TABLE "pages_blocks_adaptation_guide_schedule_days" CASCADE;
  DROP TABLE "pages_blocks_adaptation_guide_steps" CASCADE;
  DROP TABLE "pages_blocks_adaptation_guide" CASCADE;
  DROP TABLE "pages_blocks_pricing_price_items" CASCADE;
  DROP TABLE "pages_blocks_pricing_diets" CASCADE;
  DROP TABLE "pages_blocks_pricing_subsidies" CASCADE;
  DROP TABLE "pages_blocks_pricing" CASCADE;
  DROP TABLE "_pages_v_blocks_reviews_carousel" CASCADE;
  DROP TABLE "_pages_v_blocks_contact_info" CASCADE;
  DROP TABLE "_pages_v_blocks_adaptation_guide_sections" CASCADE;
  DROP TABLE "_pages_v_blocks_adaptation_guide_tips" CASCADE;
  DROP TABLE "_pages_v_blocks_adaptation_guide_schedule_days" CASCADE;
  DROP TABLE "_pages_v_blocks_adaptation_guide_steps" CASCADE;
  DROP TABLE "_pages_v_blocks_adaptation_guide" CASCADE;
  DROP TABLE "_pages_v_blocks_pricing_price_items" CASCADE;
  DROP TABLE "_pages_v_blocks_pricing_diets" CASCADE;
  DROP TABLE "_pages_v_blocks_pricing_subsidies" CASCADE;
  DROP TABLE "_pages_v_blocks_pricing" CASCADE;
  DROP TABLE "forms_blocks_date" CASCADE;
  ALTER TABLE "pages_blocks_form_block" ADD COLUMN "enable_intro" boolean;
  ALTER TABLE "pages_blocks_form_block" ADD COLUMN "intro_content" jsonb;
  ALTER TABLE "_pages_v_blocks_form_block" ADD COLUMN "enable_intro" boolean;
  ALTER TABLE "_pages_v_blocks_form_block" ADD COLUMN "intro_content" jsonb;
  ALTER TABLE "pages_blocks_form_block" DROP COLUMN "eyebrow";
  ALTER TABLE "pages_blocks_form_block" DROP COLUMN "heading";
  ALTER TABLE "pages_blocks_form_block" DROP COLUMN "description";
  ALTER TABLE "pages_blocks_form_block" DROP COLUMN "anchor";
  ALTER TABLE "_pages_v_blocks_form_block" DROP COLUMN "eyebrow";
  ALTER TABLE "_pages_v_blocks_form_block" DROP COLUMN "heading";
  ALTER TABLE "_pages_v_blocks_form_block" DROP COLUMN "description";
  ALTER TABLE "_pages_v_blocks_form_block" DROP COLUMN "anchor";
  DROP TYPE "public"."enum_pages_blocks_adaptation_guide_steps_link_type";
  DROP TYPE "public"."enum_pages_blocks_pricing_cta_type";
  DROP TYPE "public"."enum__pages_v_blocks_adaptation_guide_steps_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_pricing_cta_type";`)
}
