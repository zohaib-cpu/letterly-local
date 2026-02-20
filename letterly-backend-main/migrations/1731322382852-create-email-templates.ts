import { MigrationInterface, QueryRunner } from "typeorm";
import { DB_TABLES } from '../src/config/db-tables';

export class CreateEmailTemplates1731322382852 implements MigrationInterface {
    name = 'CreateEmailTemplates1731322382852'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            INSERT INTO "${DB_TABLES.EMAIL_TEMPLATE}" ("id", "subject", "text", "purposeDescription", "organizationId", "languageId")
            VALUES 
            (1, 'Woohoo! 🎉 New submission waiting for your feedback!', 'Hello awesome coach! 
<br><br>
A new article has just landed in your review box! One of our amazing writers has submitted their work and can''t wait for your feedback! <br><br>

Quick details:<br>
- Student: {{studentName}}<br>
- Assignment: {{assignmentName}}<br>
<br>
Remember, you can access the submission at {{submissionUrl}}.<br>
Our young writers are super excited to hear your thoughts!<br>
<br>
Happy reviewing!', 'This is a notification of the submission.', 1, 1),
            (2, 'Great news! 🌟 Your feedback is ready to explore!', 'Hello awesome writer (and parent)!<br><br>

Exciting update - your coach has finished reviewing your article and left some fantastic feedback for you! <br><br>

Ready to discover your coach''s thoughts? Head over to the {{submissionUrl}} to check it out!<br>
<br>
Remember:<br>
- Take your time reading through the feedback<br>
- Think about how you can use these tips in your next article<br>
<br>
Keep up the amazing work!', 'This is a notification of the feedback.', 1, 1),
            (3, 'Your article is heading to publication! 🎊', 'Hello superstar writer!<br><br>

Amazing news! Your coach has approved your article for publication - congratulations!<br><br>

Your hard work and creativity are about to be shared with the world! The article will be published soon, and we''ll let you know the moment it goes live.

Keep that awesome writing spirit going! Can''t wait to see what you create next!<br>
<br>
Stay tuned for the publication announcement!', 'This is a notification of the approval for publication.', 1, 1),
            (4, 'YOU DID IT! 🌟 Your article is now LIVE!', 'Hello published writer!!!<br><br>

HUGE congratulations! Your article is now officially published and ready for the world to see! What an incredible achievement!<br><br>

You can view your published masterpiece here: {{articleUrl}}<br>
<br>
Some ways to celebrate:<br>
- Share your article with friends and family!<br>
- Give yourself a pat on the back for this awesome accomplishment<br>
- Start brainstorming your next amazing piece<br>
<br>
Remember, every published article is a stepping stone in your writing journey. We''re so proud of your hard work!<br>
<br>
Keep shining and writing!', 'This is a notification of the publication.', 1, 1),
(5, '📚 Ready to Rock Your Weekly Reading? Let''s Go!','Hello awesome writers!!!<br><br>
Hope you''re having a fantastic Sunday! 🌟 <br>It''s time for your weekly reading check-in! Head over to the reading portal at <a href="{{portalUrl}}" style="color: #C900A1; text-decoration: none;">portal</a> and make sure you''re up to date with all your materials.<br><br>
Need help? We''re here for you!<br><br>
Keep being amazing! 💫', '',1,1),
(6, '✍️ Your Writing Progress Update! {{numberOfAssignments}} Drafts Pending', 'Hey fantastic writers!<br><br>
Quick check-in on your writing journey! You currently have:<br>
{{pendingAssignmentsList}}<br><br>
Don''t forget to keep that creative momentum going! Head to <a href="{{portalUrl}}" style="color: #C900A1; text-decoration: none;">portal</a> to submit your work.<br><br>
You''re doing great! 🌟', '',1,1),
(7, '📝 Your Weekly Writing Roundup - Let''s Check In!','Hello amazing writers!<br><br>
Here''s your end-of-week status update:<br>
Completed Assignments:<br>
{{completedAssignmentsList}}<br><br>
Outstanding Assignments:<br>
{{pendingAssignmentsList}}<br><br>
Keep shining! ✨','',1,1),
(8, '⏰ Feedback Required: Student Draft Awaiting Review', 'Hi coach,<br><br>
This is a friendly reminder that a student draft has been waiting for feedback for 36 hours. Details:<br>
Student: {{studentName}}<br>
Assignment: {{assignmentName}}<br>
Submission Time: {{submissionTime}}<br><br>
Please provide feedback at your earliest convenience to maintain our quick response times.<br>You can access the submission at <a href="{{submissionUrl}}" style="color: #C900A1; text-decoration: none;">this link</a>.<br><br>
Best regards,<br>
Letterly', '',1,1),
(9, '🚨 Urgent: Extended Feedback Delay Alert', 'Dear coach,<br><br>
A student submission has been pending feedback for 48 hours:<br>
Student: {{studentName}}<br>
Assignment: {{assignmentName}}<br>
Submission Time: {{submissionTime}}<br>
Assigned Coach: {{coachName}}<br><br>
This requires immediate attention to maintain our feedback standards.<br>You can access the submission at <a href="{{submissionUrl}}" style="color: #C900A1; text-decoration: none;">this link</a>.<br><br>
Best regards,<br>
Letterly', '',1,1)

            ON CONFLICT ("id") DO UPDATE
            SET "subject" = EXCLUDED.subject, "text" = EXCLUDED.text, "purposeDescription" = EXCLUDED."purposeDescription", "organizationId" = EXCLUDED."organizationId", "languageId" = EXCLUDED."languageId"
          `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {}
}
