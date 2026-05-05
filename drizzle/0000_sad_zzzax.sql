CREATE TABLE `password_entries` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text,
	`app_name` text NOT NULL,
	`username` text NOT NULL,
	`password` text NOT NULL,
	`website` text,
	`notes` text,
	`icon_url` text,
	`strength` text,
	`has_verification_code` integer DEFAULT false,
	`created_at` integer NOT NULL,
	`modified_at` integer NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `user_settings` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text,
	`auto_lock_enabled` integer DEFAULT true,
	`biometric_enabled` integer DEFAULT false,
	`daily_reminder_enabled` integer DEFAULT true,
	`celebration_reminder_enabled` integer DEFAULT true,
	`has_completed_onboarding` integer DEFAULT false,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE UNIQUE INDEX `user_settings_user_id_unique` ON `user_settings` (`user_id`);--> statement-breakpoint
CREATE TABLE `users` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`email` text NOT NULL,
	`avatar` text,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `users_email_unique` ON `users` (`email`);--> statement-breakpoint
CREATE TABLE `verification_codes` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text,
	`app_name` text NOT NULL,
	`username` text NOT NULL,
	`secret` text NOT NULL,
	`icon_url` text,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `wifi_networks` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text,
	`ssid` text NOT NULL,
	`password` text NOT NULL,
	`security` text NOT NULL,
	`is_connected` integer DEFAULT false,
	`signal_strength` integer NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
