from flask import Blueprint, request, jsonify
from app import db
from app.models import WeeklyPlan, PlanTopic, DailyProgress, ContentLibrary
from datetime import datetime, timedelta
import uuid

weekly_plan_bp = Blueprint('weekly_plan', __name__)

# 临时存储创建会话
creation_sessions = {}


@weekly_plan_bp.route('/start', methods=['POST'])
def start_plan():
    """1. 开始创建计划"""
    data = request.json
    user_id = data.get('user_id')
    character = data.get('character', 'maria')

    # 创建会话
    session_id = str(uuid.uuid4())
    creation_sessions[session_id] = {
        'user_id': user_id,
        'character': character,
        'current_step': 1,
        'selections': {}
    }

    return jsonify({
        'sessionId': session_id,
        'status': 'started',
        'currentStep': 1,
        'totalSteps': 5,
        'mariaGreeting': {
            'message': '嘿！Grab a coffee，我们一起decide这周学什么吧～',
            'avatarUrl': '/avatars/maria.png'
        }
    }), 200


@weekly_plan_bp.route('/topics/<category>', methods=['GET'])
def get_topics(category):
    """2. 获取话题选项"""
    user_id = request.args.get('user_id')
    session_id = request.args.get('session_id')

    # 从数据库获取该类别的内容选项
    contents = ContentLibrary.query.filter_by(category=category).all()

    # 如果数据库为空，返回示例数据
    if not contents:
        contents = _get_sample_content(category)
        options = contents
    else:
        options = [content.to_dict() for content in contents]

    # Maria推荐逻辑（简化版：推荐第一个）
    maria_recommendation = options[0]['contentId'] if options else None

    recommendation_reasons = {
        'chinese_culture': '春节coming up, perfect timing!',
        'specialty': '这是我最爱的topic!',
        'daily_life': '这个super实用！',
        'language_point': '这个will help你express better!'
    }

    return jsonify({
        'category': category,
        'options': options,
        'mariaRecommendation': maria_recommendation,
        'recommendationReason': recommendation_reasons.get(category, '')
    }), 200


@weekly_plan_bp.route('/select-topic', methods=['POST'])
def select_topic():
    """3. 提交用户选择"""
    data = request.json
    session_id = data.get('session_id')
    category = data.get('category')
    selected_content_id = data.get('selected_content_id')

    if session_id not in creation_sessions:
        return jsonify({'error': 'Invalid session'}), 400

    # 保存选择
    creation_sessions[session_id]['selections'][category] = selected_content_id
    current_step = creation_sessions[session_id]['current_step']
    creation_sessions[session_id]['current_step'] = current_step + 1

    # 确定下一个类别
    categories = ['chinese_culture', 'specialty', 'daily_life', 'language_point']
    next_category = None
    if current_step < 4:
        next_category = categories[current_step]

    return jsonify({
        'status': 'success',
        'currentStep': current_step + 1,
        'nextCategory': next_category,
        'progress': {
            'completedSteps': current_step,
            'totalSteps': 5
        }
    }), 200


@weekly_plan_bp.route('/set-intensity', methods=['POST'])
def set_intensity():
    """4. 设置学习强度"""
    data = request.json
    session_id = data.get('session_id')
    intensity = data.get('intensity')

    if session_id not in creation_sessions:
        return jsonify({'error': 'Invalid session'}), 400

    creation_sessions[session_id]['intensity'] = intensity

    # 根据强度调整
    intensity_config = {
        'light': {'daily_minutes': 10, 'tasks_per_day': 1},
        'moderate': {'daily_minutes': 15, 'tasks_per_day': 1},
        'challenging': {'daily_minutes': 20, 'tasks_per_day': 2}
    }

    return jsonify({
        'status': 'success',
        'adjustedSchedule': intensity_config.get(intensity, intensity_config['moderate'])
    }), 200


@weekly_plan_bp.route('/finalize', methods=['POST'])
def finalize_plan():
    """5. 完成计划创建"""
    data = request.json
    session_id = data.get('session_id')
    user_id = data.get('user_id')

    if session_id not in creation_sessions:
        return jsonify({'error': 'Invalid session'}), 400

    session = creation_sessions[session_id]

    # 创建WeeklyPlan
    today = datetime.now().date()
    week_start = today - timedelta(days=today.weekday())  # 本周一
    week_end = week_start + timedelta(days=6)

    plan = WeeklyPlan(
        user_id=user_id,
        character_key=session.get('character', 'maria'),
        week_start_date=week_start,
        week_end_date=week_end,
        user_intensity=session.get('intensity', 'moderate')
    )
    db.session.add(plan)
    db.session.flush()

    # 创建PlanTopics
    days_map = {
        'chinese_culture': ['Monday', 'Thursday'],
        'specialty': ['Tuesday', 'Friday'],
        'daily_life': ['Wednesday', 'Saturday'],
        'language_point': ['Sunday']
    }

    topics_response = []
    for category, content_id in session['selections'].items():
        # 获取内容详情
        content = ContentLibrary.query.get(content_id)
        if content:
            title = content.title
            estimated_minutes = content.estimated_minutes
        else:
            # 示例数据
            sample_titles = {
                'chinese_culture': '饺子文化',
                'specialty': '网球规则',
                'daily_life': '超市购物',
                'language_point': '量词用法'
            }
            title = sample_titles.get(category, category)
            estimated_minutes = 15

        topic = PlanTopic(
            plan_id=plan.plan_id,
            topic_category=category,
            topic_title=title,
            content_id=content_id,
            selected_by='user',
            maria_suggested=False,
            assigned_days=days_map.get(category, ['Monday']),
            estimated_minutes=estimated_minutes
        )
        db.session.add(topic)

        topics_response.append({
            'category': category,
            'title': title,
            'days': days_map.get(category, ['Monday']),
            'estimatedMinutes': estimated_minutes
        })

    db.session.commit()

    # 清理会话
    del creation_sessions[session_id]

    return jsonify({
        'planId': plan.plan_id,
        'weekStartDate': week_start.isoformat(),
        'weekEndDate': week_end.isoformat(),
        'topics': topics_response,
        'schedule': _build_schedule(topics_response),
        'mariaCelebration': {
            'message': 'Perfect! I love这个plan! 💕',
            'animation': 'high_five'
        }
    }), 201


@weekly_plan_bp.route('/<plan_id>', methods=['GET'])
def get_plan(plan_id):
    """6. 获取计划详情"""
    plan = WeeklyPlan.query.get_or_404(plan_id)
    topics = PlanTopic.query.filter_by(plan_id=plan_id).all()

    # 计算进度
    progress = _calculate_progress(plan_id)

    # 今日任务
    today = datetime.now().date()
    today_tasks = []
    for topic in topics:
        if today.strftime('%A') in topic.assigned_days:
            today_tasks.append({
                'topic': topic.topic_title,
                'estimatedMinutes': topic.estimated_minutes,
                'isCompleted': topic.is_completed
            })

    return jsonify({
        'planId': plan.plan_id,
        'weekInfo': {
            'startDate': plan.week_start_date.isoformat(),
            'endDate': plan.week_end_date.isoformat(),
            'createdAt': plan.created_at.isoformat()
        },
        'topics': [t.to_dict() for t in topics],
        'progress': progress,
        'today': {
            'date': today.isoformat(),
            'tasks': today_tasks
        }
    }), 200


@weekly_plan_bp.route('/<plan_id>/progress', methods=['POST'])
def update_progress(plan_id):
    """7. 更新每日进度"""
    data = request.json

    progress = DailyProgress(
        plan_id=plan_id,
        topic_id=data.get('topic_id'),
        user_id=data.get('user_id'),
        date=datetime.fromisoformat(data.get('date')).date(),
        day_of_week=datetime.fromisoformat(data.get('date')).strftime('%A'),
        is_completed=data.get('completed', False),
        completed_at=datetime.now() if data.get('completed') else None,
        new_words_count=data.get('study_data', {}).get('new_words_count', 0),
        conversations_count=data.get('study_data', {}).get('conversations_count', 0),
        study_minutes=data.get('study_data', {}).get('study_minutes', 0),
        difficulty_rating=data.get('difficulty_rating')
    )

    db.session.add(progress)

    # 更新话题完成状态
    if data.get('completed'):
        topic = PlanTopic.query.get(data.get('topic_id'))
        if topic:
            topic.is_completed = True
            topic.completed_at = datetime.now()

    db.session.commit()

    # 重新计算进度
    updated_progress = _calculate_progress(plan_id)

    return jsonify({
        'status': 'success',
        'updatedProgress': {
            'daysCompleted': updated_progress['daysCompleted'],
            'completionRate': updated_progress['completionRate']
        },
        'mariaReaction': {
            'type': 'celebration',
            'message': '🎉 Yay! 你完成了今天的任务！'
        }
    }), 200


@weekly_plan_bp.route('/<plan_id>/summary', methods=['GET'])
def get_summary(plan_id):
    """9. 周末总结"""
    plan = WeeklyPlan.query.get_or_404(plan_id)
    progress = _calculate_progress(plan_id)

    return jsonify({
        'planId': plan.plan_id,
        'completionStatus': 'completed' if progress['completionRate'] >= 1.0 else 'in_progress',
        'completionRate': progress['completionRate'],
        'stats': progress['stats'],
        'achievements': [],
        'mariaHighlights': [],
        'celebration': {
            'message': 'OMG we完成了整周的计划！I\'m SO proud of us! 💕',
            'animation': 'week_complete'
        }
    }), 200


# ============================================
# Helper Functions
# ============================================

def _calculate_progress(plan_id):
    """计算计划进度"""
    progress_records = DailyProgress.query.filter_by(plan_id=plan_id).all()

    completed = sum(1 for p in progress_records if p.is_completed)
    total_days = 7

    stats = {
        'newWords': sum(p.new_words_count for p in progress_records),
        'conversations': sum(p.conversations_count for p in progress_records),
        'totalMinutes': sum(p.study_minutes for p in progress_records)
    }

    return {
        'daysCompleted': completed,
        'totalDays': total_days,
        'completionRate': round(completed / total_days, 2) if total_days > 0 else 0,
        'stats': stats
    }


def _build_schedule(topics):
    """构建每日日程"""
    schedule = {}
    for topic in topics:
        for day in topic['days']:
            if day not in schedule:
                schedule[day] = []
            schedule[day].append(topic['category'])
    return schedule


def _get_sample_content(category):
    """获取示例内容数据"""
    samples = {
        'chinese_culture': [
            {
                'contentId': 'dumplings_101',
                'category': 'chinese_culture',
                'title': '饺子文化',
                'subtitle': '为什么中国人love饺子',
                'description': '了解饺子的历史和文化意义',
                'vocabularyPreview': ['馅儿', '皮儿', '包', '煮'],
                'difficulty': 'beginner',
                'estimatedMinutes': 15,
                'mariaComment': '我超想学包饺子！',
                'previewImage': '/images/dumplings.jpg'
            },
            {
                'contentId': 'spring_festival',
                'category': 'chinese_culture',
                'title': '春节习俗',
                'subtitle': 'Chinese New Year traditions',
                'description': '春节的传统习俗和庆祝方式',
                'vocabularyPreview': ['红包', '春联', '鞭炮', '团圆'],
                'difficulty': 'beginner',
                'estimatedMinutes': 15,
                'mariaComment': '春节听起来so fun!',
                'previewImage': '/images/spring_festival.jpg'
            },
            {
                'contentId': 'tea_culture',
                'category': 'chinese_culture',
                'title': '中国茶文化',
                'subtitle': 'The art of Chinese tea',
                'description': '了解中国茶的种类和茶道',
                'vocabularyPreview': ['绿茶', '红茶', '功夫茶', '茶艺'],
                'difficulty': 'intermediate',
                'estimatedMinutes': 20,
                'mariaComment': '我想learn tea ceremony!',
                'previewImage': '/images/tea.jpg'
            }
        ],
        'specialty': [
            {
                'contentId': 'tennis_rules',
                'category': 'specialty',
                'title': '网球规则',
                'subtitle': 'Tennis rules in Chinese',
                'description': '学习网球相关的中文术语',
                'vocabularyPreview': ['发球', '接发球', '得分', '比赛'],
                'difficulty': 'beginner',
                'estimatedMinutes': 15,
                'mariaComment': '这是我的专业！',
                'previewImage': '/images/tennis.jpg'
            }
        ],
        'daily_life': [
            {
                'contentId': 'supermarket',
                'category': 'daily_life',
                'title': '超市购物',
                'subtitle': 'Shopping at the supermarket',
                'description': '超市购物的常用表达',
                'vocabularyPreview': ['结账', '打折', '新鲜', '过期'],
                'difficulty': 'beginner',
                'estimatedMinutes': 15,
                'mariaComment': '超级实用！',
                'previewImage': '/images/supermarket.jpg'
            }
        ],
        'language_point': [
            {
                'contentId': 'measure_words',
                'category': 'language_point',
                'title': '量词用法',
                'subtitle': 'Chinese measure words',
                'description': '常用量词的使用方法',
                'vocabularyPreview': ['个', '只', '条', '张'],
                'difficulty': 'beginner',
                'estimatedMinutes': 15,
                'mariaComment': '这个很important!',
                'previewImage': '/images/grammar.jpg'
            }
        ]
    }

    return samples.get(category, [])
