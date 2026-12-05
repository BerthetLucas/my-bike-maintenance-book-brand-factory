CREATE TABLE "brand" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"name" varchar NOT NULL,
	"sparePartOnly" boolean NOT NULL,
	"bicycleOnly" boolean NOT NULL
);
