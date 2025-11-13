from datetime import datetime
from app import db
import uuid


class PlanTopic(db.Model):
    """学习话题表（每周4个话题）"""

    __tablename__ = 'plan_topics'

    # 主键
    topic_id = db.Column(db.String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    plan_id = db.Column(db.String(36), db.ForeignKey('weekly_plans.plan_id', ondelete='CASCADE'), nullable=False)

    # 话题类型
    topic_category = db.Column(db.String(30), nullable=False)
    # 'chinese_culture', 'specialty', 'daily_life', 'language_point'

    # 话题内容
    topic_title = db.Column(db.String(200), nullable=False)
    topic_subtitle = db.Column(db.String(200))
    content_id = db.Column(db.String(50), nullable=False)

    # 选择信息
    selected_by = db.Column(db.String(20))  # 'user', 'maria', 'system'
    maria_comment = db.Column(db.Text)
    maria_suggested = db.Column(db.Boolean, default=False)

    # 学习安排
    assigned_days = db.Column(db.ARRAY(db.String))  # ['Monday', 'Wednesday']
    estimated_minutes = db.Column(db.Integer)

    # 状态
    is_completed = db.Column(db.Boolean, default=False)
    completed_at = db.Column(db.DateTime)

    # 索引
    __table_args__ = (
        db.Index('idx_plan', 'plan_id'),
        db.Index('idx_category', 'topic_category'),
    )

    def to_dict(self):
        """Convert to dictionary"""
        return {
            'topicId': self.topic_id,
            'category': self.topic_category,
            'title': self.topic_title,
            'subtitle': self.topic_subtitle,
            'contentId': self.content_id,
            'selectedBy': self.selected_by,
            'mariaComment': self.maria_comment,
            'mariaSuggested': self.maria_suggested,
            'assignedDays': self.assigned_days or [],
            'estimatedMinutes': self.estimated_minutes,
            'isCompleted': self.is_completed,
            'completedAt': self.completed_at.isoformat() if self.completed_at else None,
        }

    def __repr__(self):
        return f'<PlanTopic {self.topic_id} - {self.topic_title}>'
