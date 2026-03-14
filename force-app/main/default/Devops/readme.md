## Branches

Git branch

Create new branch 
  step1: Create branch --- git branch <BranchName>
  step2:switch to new branch -- git checkout <BranchName>

 git switch <branch name>    ---  used to switch new branch
 git switch -c  <create branch name> <main branch name>
Ex : git switch -c  devpro dev   ---- create a devpro branch and switch to that branch


 ## git stash

Git stash

Use case
    • You are working on a feature
    • A bug fix suddenly needs to be done
    • You stash your work, switch branches, fix the bug

git stash pop
Purpose: Apply the stash and remove it from the stack.

Typical real workflow

git stash
git checkout main
# fix bug
git checkout feature-branch
git stash pop

## git worktree

Git worktree add <location--> <branch>

Git worktree add ./checkout dev

Git worktree add -b <new-branch> <location-> exiting-branch>

Git worktree add -b feature/checkout  ./checkout  dev

## remove worktree

Git worktree remove checkout

## List worktree

Git worktree list

## adding chery pick concept in this file for example to understand it 