from datetime import datetime
from app import db
import uuid


class DailyProgress(db.Model):
    """每日进度表"""

    __tablename__ = 'daily_progress'

    # 主键
    progress_id = db.Column(db.String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    plan_id = db.Column(db.String(36), db.ForeignKey('weekly_plans.plan_id', ondelete='CASCADE'), nullable=False)
    topic_id = db.Column(db.String(36), db.ForeignKey('plan_topics.topic_id', ondelete='CASCADE'), nullable=False)
    user_id = db.Column(db.String(50), nullable=False)

    # 日期
    date = db.Column(db.Date, nullable=False)
    day_of_week = db.Column(db.String(10))  # 'Monday', 'Tuesday'...

    # 完成状态
    is_completed = db.Column(db.Boolean, default=False)
    completed_at = db.Column(db.DateTime)

    # 学习数据
    new_words_count = db.Column(db.Integer, default=0)
    conversations_count = db.Column(db.Integer, default=0)
    study_minutes = db.Column(db.Integer, default=0)

    # 用户反馈
    difficulty_rating = db.Column(db.Integer)  # 1-5

    # 索引和约束
    __table_args__ = (
        db.UniqueConstraint('plan_id', 'date', name='uq_plan_date'),
        db.Index('idx_user_date', 'user_id', 'date'),
    )

    def to_dict(self):
        """Convert to dictionary"""
        return {
            'progressId': self.progress_id,
            'planId': self.plan_id,
            'topicId': self.topic_id,
            'userId': self.user_id,
            'date': self.date.isoformat() if self.date else None,
            'dayOfWeek': self.day_of_week,
            'isCompleted': self.is_completed,
            'completedAt': self.completed_at.isoformat() if self.completed_at else None,
            'newWordsCount': self.new_words_count,
            'conversationsCount': self.conversations_count,
            'studyMinutes': self.study_minutes,
            'difficultyRating': self.difficulty_rating,
        }

    def __repr__(self):
        return f'<DailyProgress {self.progress_id} - {self.date}>'
