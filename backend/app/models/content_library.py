from app import db


class ContentLibrary(db.Model):
    """内容库表（4个话题数据库）"""

    __tablename__ = 'content_library'

    # 主键
    content_id = db.Column(db.String(50), primary_key=True)

    # 分类
    category = db.Column(db.String(30), nullable=False)
    # 'chinese_culture', 'tennis', 'daily_life', 'grammar'
    sub_category = db.Column(db.String(50))

    # 内容信息
    title = db.Column(db.String(200), nullable=False)
    subtitle = db.Column(db.String(200))
    description = db.Column(db.Text)

    # 学习内容
    vocabulary = db.Column(db.JSON)  # [{chinese, pinyin, english, audio_url}]
    key_phrases = db.Column(db.JSON)
    grammar_points = db.Column(db.JSON)

    # 元数据
    difficulty_level = db.Column(db.String(20))  # 'beginner', 'intermediate'
    estimated_minutes = db.Column(db.Integer)
    tags = db.Column(db.ARRAY(db.String))

    # Maria相关
    maria_context = db.Column(db.Text)  # Maria为什么推荐这个
    maria_use_case = db.Column(db.Text)  # Maria在什么场景用到

    # 索引
    __table_args__ = (
        db.Index('idx_category', 'category'),
        db.Index('idx_difficulty', 'difficulty_level'),
    )

    def to_dict(self):
        """Convert to dictionary"""
        return {
            'contentId': self.content_id,
            'category': self.category,
            'subCategory': self.sub_category,
            'title': self.title,
            'subtitle': self.subtitle,
            'description': self.description,
            'vocabularyPreview': self.vocabulary[:4] if self.vocabulary else [],
            'keyPhrases': self.key_phrases,
            'grammarPoints': self.grammar_points,
            'difficulty': self.difficulty_level,
            'estimatedMinutes': self.estimated_minutes,
            'tags': self.tags or [],
            'mariaComment': self.maria_context,
            'mariaUseCase': self.maria_use_case,
        }

    def __repr__(self):
        return f'<ContentLibrary {self.content_id} - {self.title}>'
