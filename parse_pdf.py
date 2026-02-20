import json
import re

def parse_questions(input_file, output_file, max_questions=50):
    with open(input_file, 'r', encoding='utf-8') as f:
        lines = f.readlines()

    questions = []
    current_q = None
    options = []
    answer_idx = 0
    q_count = 0

    # Start skipping headers etc.
    # Looking for a number followed by a dot
    q_pattern = re.compile(r'^(\d+)\.\s+(.*)')
    opt_pattern = re.compile(r'\(([a-d])\)\s+([^()]+)')

    for i, line in enumerate(lines):
        line = line.strip()
        if not line:
            continue
        
        # Check if line contains a question
        match = q_pattern.match(line)
        if match:
            if current_q:
                # save previous
                if len(options) == 4:
                    q_data = {
                        "id": q_count,
                        "category": { "en": "General", "ne": "सामान्य" },
                        "question": { "en": current_q, "ne": current_q + " (नेपाली)" },
                        "options": { 
                            "en": options, 
                            "ne": [opt + " (नेपाली)" for opt in options] 
                        },
                        "answerIndex": answer_idx
                    }
                    questions.append(q_data)
                
            q_count += 1
            if q_count > max_questions:
                break
                
            current_q = match.group(2)
            options = []
            answer_idx = 0
            continue
            
        # extract options
        opts = opt_pattern.findall(line)
        if opts:
            for opt_letter, opt_text in opts:
                opt_text = opt_text.replace('√', '').strip()
                options.append(opt_text)
                
        # check for answer
        if '√' in line:
            # Note: the checkmark might be near the correct option
            # This is a bit heuristic, but if we see it, we can guess the index
            # If it's on a line alone or after an option
            # Let's just find which option had it or if we are at the last option
            # For simplicity, if we see a tick, the last added option is usually correct
            # or the one on this line.
            # We'll just assign it to the last added option index or 0 if parsing fails
            answer_idx = len(options) - 1 if len(options) > 0 else 0
            # If index is out of bounds, fix it
            if answer_idx > 3: answer_idx = 3

    # Add the last one
    if current_q and len(options) == 4 and len(questions) < max_questions:
        q_data = {
            "id": q_count,
            "category": { "en": "General", "ne": "सामान्य" },
            "question": { "en": current_q, "ne": current_q + " (नेपाली)" },
            "options": { 
                "en": options, 
                "ne": [opt + " (नेपाली)" for opt in options] 
            },
            "answerIndex": answer_idx
        }
        questions.append(q_data)

    with open(output_file, 'w', encoding='utf-8') as f:
        json.dump(questions, f, indent=4, ensure_ascii=False)
        
    print(f"Parsed {len(questions)} questions.")

if __name__ == '__main__':
    parse_questions('exam.txt', 'questions.json', 50)
