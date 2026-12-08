-- Blog posts and comments can be longer than MySQL's default VARCHAR(191).
ALTER TABLE `Post` MODIFY `content` TEXT NOT NULL;
ALTER TABLE `Comment` MODIFY `content` TEXT NOT NULL;
