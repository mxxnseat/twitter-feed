CREATE TABLE "users_followers" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "users_followers_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"user_id" integer,
	"follower_id" integer,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"deleted_at" timestamp,
	CONSTRAINT "user_id_follower_id_unique" UNIQUE("user_id","follower_id")
);
--> statement-breakpoint
CREATE INDEX "user_id_index" ON "users_followers" ("user_id") WHERE deleted_at is null;--> statement-breakpoint
CREATE INDEX "follower_id_index" ON "users_followers" ("follower_id") WHERE deleted_at is null;--> statement-breakpoint
CREATE INDEX "created_at" ON "users_followers" ("created_at");--> statement-breakpoint
ALTER TABLE "users_followers" ADD CONSTRAINT "users_followers_user_id_users_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id");--> statement-breakpoint
ALTER TABLE "users_followers" ADD CONSTRAINT "users_followers_follower_id_users_id_fkey" FOREIGN KEY ("follower_id") REFERENCES "users"("id");