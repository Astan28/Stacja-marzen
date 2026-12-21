import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "pages_blocks_daily_schedule_schedule" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"time" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_daily_schedule" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"intro_note" varchar,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_activities_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_activities" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"intro_note" varchar,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_daily_schedule_schedule" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"time" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_daily_schedule" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"intro_note" varchar,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_activities_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_activities" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"intro_note" varchar,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  ALTER TABLE "pages_blocks_daily_schedule_schedule" ADD CONSTRAINT "pages_blocks_daily_schedule_schedule_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_daily_schedule"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_daily_schedule" ADD CONSTRAINT "pages_blocks_daily_schedule_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_activities_items" ADD CONSTRAINT "pages_blocks_activities_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_activities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_activities" ADD CONSTRAINT "pages_blocks_activities_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_daily_schedule_schedule" ADD CONSTRAINT "_pages_v_blocks_daily_schedule_schedule_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_daily_schedule"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_daily_schedule" ADD CONSTRAINT "_pages_v_blocks_daily_schedule_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_activities_items" ADD CONSTRAINT "_pages_v_blocks_activities_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_activities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_activities" ADD CONSTRAINT "_pages_v_blocks_activities_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_daily_schedule_schedule_order_idx" ON "pages_blocks_daily_schedule_schedule" USING btree ("_order");
  CREATE INDEX "pages_blocks_daily_schedule_schedule_parent_id_idx" ON "pages_blocks_daily_schedule_schedule" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_daily_schedule_order_idx" ON "pages_blocks_daily_schedule" USING btree ("_order");
  CREATE INDEX "pages_blocks_daily_schedule_parent_id_idx" ON "pages_blocks_daily_schedule" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_daily_schedule_path_idx" ON "pages_blocks_daily_schedule" USING btree ("_path");
  CREATE INDEX "pages_blocks_activities_items_order_idx" ON "pages_blocks_activities_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_activities_items_parent_id_idx" ON "pages_blocks_activities_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_activities_order_idx" ON "pages_blocks_activities" USING btree ("_order");
  CREATE INDEX "pages_blocks_activities_parent_id_idx" ON "pages_blocks_activities" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_activities_path_idx" ON "pages_blocks_activities" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_daily_schedule_schedule_order_idx" ON "_pages_v_blocks_daily_schedule_schedule" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_daily_schedule_schedule_parent_id_idx" ON "_pages_v_blocks_daily_schedule_schedule" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_daily_schedule_order_idx" ON "_pages_v_blocks_daily_schedule" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_daily_schedule_parent_id_idx" ON "_pages_v_blocks_daily_schedule" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_daily_schedule_path_idx" ON "_pages_v_blocks_daily_schedule" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_activities_items_order_idx" ON "_pages_v_blocks_activities_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_activities_items_parent_id_idx" ON "_pages_v_blocks_activities_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_activities_order_idx" ON "_pages_v_blocks_activities" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_activities_parent_id_idx" ON "_pages_v_blocks_activities" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_activities_path_idx" ON "_pages_v_blocks_activities" USING btree ("_path");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_blocks_daily_schedule_schedule" CASCADE;
  DROP TABLE "pages_blocks_daily_schedule" CASCADE;
  DROP TABLE "pages_blocks_activities_items" CASCADE;
  DROP TABLE "pages_blocks_activities" CASCADE;
  DROP TABLE "_pages_v_blocks_daily_schedule_schedule" CASCADE;
  DROP TABLE "_pages_v_blocks_daily_schedule" CASCADE;
  DROP TABLE "_pages_v_blocks_activities_items" CASCADE;
  DROP TABLE "_pages_v_blocks_activities" CASCADE;`)
}
