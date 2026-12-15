CREATE TABLE "companies" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" varchar(100) NOT NULL,
	"company_type" varchar(20) NOT NULL,
	"location" varchar(100) NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "companies_name_unique" UNIQUE("name")
);
--> statement-breakpoint
CREATE TABLE "supply_relationships" (
	"id" serial PRIMARY KEY NOT NULL,
	"provider_company_id" integer NOT NULL,
	"customer_company_id" integer NOT NULL,
	"component_name" varchar(100) NOT NULL,
	CONSTRAINT "unique_supply_relationship" UNIQUE("provider_company_id","customer_company_id","component_name"),
	CONSTRAINT "different_provider_and_customer" CHECK ("supply_relationships"."provider_company_id" <> "supply_relationships"."customer_company_id")
);
--> statement-breakpoint
ALTER TABLE "supply_relationships" ADD CONSTRAINT "supply_relationships_provider_company_id_companies_id_fk" FOREIGN KEY ("provider_company_id") REFERENCES "public"."companies"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "supply_relationships" ADD CONSTRAINT "supply_relationships_customer_company_id_companies_id_fk" FOREIGN KEY ("customer_company_id") REFERENCES "public"."companies"("id") ON DELETE no action ON UPDATE no action;