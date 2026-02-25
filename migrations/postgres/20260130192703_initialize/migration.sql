CREATE TABLE "users" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "users_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"username" varchar(64) NOT NULL UNIQUE,
	"email" varchar(128) NOT NULL UNIQUE,
	"sub_id" varchar(64) NOT NULL UNIQUE,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"deleted_at" timestamp
);
--> statement-breakpoint
CREATE INDEX "username_index" ON "users" ("username");--> statement-breakpoint
CREATE INDEX "email_index" ON "users" ("email");--> statement-breakpoint
CREATE INDEX "sub_id_index" ON "users" ("sub_id");