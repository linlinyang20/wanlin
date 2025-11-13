from flask import Blueprint, request, jsonify
from app import db
from app.models import MariaInteraction
from datetime import datetime

maria_bp = Blueprint('maria', __name__)


@maria_bp.route('/interactions', methods=['GET'])
def get_interactions():
    """8. 获取Maria互动记录"""
    user_id = request.args.get('user_id')
    plan_id = request.args.get('plan_id')
    interaction_type = request.args.get('type')

    query = MariaInteraction.query

    if plan_id:
        query = query.filter_by(plan_id=plan_id)
    if user_id:
        query = query.filter_by(user_id=user_id)
    if interaction_type:
        query = query.filter_by(interaction_type=interaction_type)

    interactions = query.order_by(MariaInteraction.created_at.desc()).all()

    return jsonify({
        'interactions': [i.to_dict() for i in interactions]
    }), 200


@maria_bp.route('/interactions', methods=['POST'])
def create_interaction():
    """创建Maria互动"""
    data = request.json

    interaction = MariaInteraction(
        plan_id=data.get('plan_id'),
        user_id=data.get('user_id'),
        interaction_type=data.get('type'),
        message=data.get('message'),
        context=data.get('context', {})
    )

    db.session.add(interaction)
    db.session.commit()

    return jsonify({
        'status': 'success',
        'interaction': interaction.to_dict()
    }), 201


@maria_bp.route('/interactions/<interaction_id>/respond', methods=['POST'])
def respond_to_interaction(interaction_id):
    """响应Maria的互动"""
    data = request.json

    interaction = MariaInteraction.query.get_or_404(interaction_id)
    interaction.user_responded = True
    interaction.user_response = data.get('response')

    db.session.commit()

    return jsonify({
        'status': 'success',
        'interaction': interaction.to_dict()
    }), 200


@maria_bp.route('/daily-encouragement', methods=['GET'])
def get_daily_encouragement():
    """获取每日鼓励"""
    user_id = request.args.get('user_id')

    encouragements = [
        '早！Ready for今天的challenge吗？',
        '新的一天，new possibilities! Let\'s go!',
        '今天也要加油哦！💪',
        'Morning! 我already excited了！',
        'Let\'s make today awesome! 你准备好了吗？'
    ]

    import random
    message = random.choice(encouragements)

    return jsonify({
        'type': 'daily_encouragement',
        'message': message,
        'mood': 'energetic',
        'timestamp': datetime.now().isoformat()
    }), 200


@maria_bp.route('/celebration', methods=['POST'])
def celebrate():
    """庆祝用户完成任务"""
    data = request.json
    celebration_type = data.get('type', 'daily')  # daily, midweek, weekly

    celebrations = {
        'daily': [
            '🎉 Yay! 你完成了今天的任务！',
            'Amazing! 你做得太好了！',
            'Perfect! I\'m so proud of you! 💕',
            '太棒了！Keep it up!'
        ],
        'midweek': [
            'Wow! 已经half way了！你真的很consistent!',
            'Mid-week check: You\'re doing GREAT! 👏',
            '坚持了half week了！I\'m impressed!'
        ],
        'weekly': [
            'OMG we完成了整周的计划！I\'m SO proud of us! 💕',
            'A WHOLE WEEK! 你太amazing了！',
            '一周完成！This is incredible! 🎊'
        ]
    }

    import random
    messages = celebrations.get(celebration_type, celebrations['daily'])
    message = random.choice(messages)

    return jsonify({
        'type': 'celebration',
        'celebrationType': celebration_type,
        'message': message,
        'animation': f'{celebration_type}_complete',
        'mood': 'proud'
    }), 200
