from datetime import datetime
from app import db
import uuid


class MariaInteraction(db.Model):
    """Maria互动记录表"""

    __tablename__ = 'maria_interactions'

    # 主键
    interaction_id = db.Column(db.String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    plan_id = db.Column(db.String(36), db.ForeignKey('weekly_plans.plan_id', ondelete='CASCADE'), nullable=False)
    user_id = db.Column(db.String(50), nullable=False)

    # 互动类型
    interaction_type = db.Column(db.String(30), nullable=False)
    # 'plan_creation', 'daily_encouragement', 'midweek_checkin',
    # 'completion_celebration', 'gentle_reminder'

    # 内容
    message = db.Column(db.Text, nullable=False)
    context = db.Column(db.JSON)  # 额外上下文数据

    # 时间
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    # 用户响应
    user_responded = db.Column(db.Boolean, default=False)
    user_response = db.Column(db.Text)

    # 索引
    __table_args__ = (
        db.Index('idx_plan_type', 'plan_id', 'interaction_type'),
        db.Index('idx_user', 'user_id'),
    )

    def to_dict(self):
        """Convert to dictionary"""
        return {
            'interactionId': self.interaction_id,
            'type': self.interaction_type,
            'message': self.message,
            'context': self.context,
            'createdAt': self.created_at.isoformat() if self.created_at else None,
            'userResponded': self.user_responded,
            'userResponse': self.user_response,
        }

    def __repr__(self):
        return f'<MariaInteraction {self.interaction_id} - {self.interaction_type}>'
