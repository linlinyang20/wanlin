from datetime import datetime
from app import db
import uuid


class WeeklyPlan(db.Model):
    """每周学习计划表"""

    __tablename__ = 'weekly_plans'

    # 主键
    plan_id = db.Column(db.String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    user_id = db.Column(db.String(50), nullable=False)
    character_key = db.Column(db.String(20), default='maria')

    # 时间信息
    week_start_date = db.Column(db.Date, nullable=False)
    week_end_date = db.Column(db.Date, nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    # 计划元数据
    user_intensity = db.Column(db.String(20))  # 'light', 'moderate', 'challenging'
    is_completed = db.Column(db.Boolean, default=False)
    completion_rate = db.Column(db.Numeric(3, 2), default=0)

    # Relationships
    topics = db.relationship('PlanTopic', backref='plan', lazy='dynamic', cascade='all, delete-orphan')
    daily_progress = db.relationship('DailyProgress', backref='plan', lazy='dynamic', cascade='all, delete-orphan')
    maria_interactions = db.relationship('MariaInteraction', backref='plan', lazy='dynamic', cascade='all, delete-orphan')

    # 索引
    __table_args__ = (
        db.Index('idx_user_week', 'user_id', 'week_start_date'),
        db.Index('idx_character', 'character_key'),
    )

    def to_dict(self):
        """Convert to dictionary"""
        return {
            'planId': self.plan_id,
            'userId': self.user_id,
            'character': self.character_key,
            'weekInfo': {
                'startDate': self.week_start_date.isoformat() if self.week_start_date else None,
                'endDate': self.week_end_date.isoformat() if self.week_end_date else None,
                'createdAt': self.created_at.isoformat() if self.created_at else None,
            },
            'userIntensity': self.user_intensity,
            'isCompleted': self.is_completed,
            'completionRate': float(self.completion_rate) if self.completion_rate else 0,
        }

    def __repr__(self):
        return f'<WeeklyPlan {self.plan_id} - User {self.user_id}>'
