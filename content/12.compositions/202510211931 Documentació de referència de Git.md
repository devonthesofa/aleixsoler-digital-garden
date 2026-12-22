---
share:
  - "true"
tags:
  - domini/informatica/desenvolupament/documentacio
  - domini/informatica/desenvolupament/git/comandes
  - domini/informatica/desenvolupament/git/documentacio
title: Documentació de referència de Git
permalink: 12.compositions/202510211931-Git-·-Documentació-de-Referència
---
## Microsoft learn
![[../_attachments/legacy/4.Archives (40-49)/49.Images/Pasted image 20231105205920.png|Pasted image 20231105205920]]
https://stackoverflow.com/questions/3689838/whats-the-difference-between-head-working-tree-and-index-in-git
## WTF
A [[../11.atoms/202604101844 Conceptes bàsics de control de versions|version control system]] (VCS) or software configuration management (SCM) is a program or set of programs that tracks changes to a collection of files. One goal of a VCS is to easly recall earlier versions of individual files or of the entire project. Another goal is to allow several team members to work on a project, even on the same file, at the same time withou affecting each other's work.

With a VCS, you can:

- See all the changes made to your project, when the changes were made, and who made them.
- Include a message with each change to explain the reasoning behind it.
- Retrieve past versions of the entire project or of individual files.
- Create _branches_, where changes can be made experimentally. This feature allows several different sets of changes (for example, features or bug fixes) to be worked on at the same time, possibly by different people, without affecting the main [[./202602172132 Conceptes bàsics de les branques de Git|branch]]. Later, you can [[./202510211931 git merge i git mergetool|merge]] the changes you want to keep back into the main branch.
- Attach a tag to a version—for example, to mark a new release.

Git is a fast, versatile, highly scalable, free, open-source VCS. Its primary author is Linus Torvalds, the creator of Linux
## Distributed version control
Earlier instances of VCSes, including CVS, Subversion (SVN), and Perforce, used a centralized server to store a project's history. This centralization meant that the one server was also potentially a single point of failure.

Git is _distributed_, which means that a project's complete history is stored both on the client _and_ on the server. You can edit files without a network connection, check them in locally, and sync with the server when a connection becomes available. If a server goes down, you still have a local copy of the project. Technically, you don't even have to have a server. Changes could be passed around in e-mail or shared by using removable media, but no one uses Git this way in practice.

https://learn.microsoft.com/en-us/training/modules/intro-to-git/1-what-is-vc
## Git terminology
To understand Git, you have to understand the terminology. Here's a short list of terms that Git users frequently use. Don't be concerned about the details for now; all these terms will become familiar as you work your way through the exercises in this module.

- **Working [[../11.atoms/202604101844 Objectes i terminologia de Git|tree]]**: The set of nested directories and files that contain the project that's being worked on.
    
- **Repository (repo)**: The directory, located at the top level of a working tree, where Git keeps all the history and metadata for a project. Repositories are almost always referred to as _repos_. A _bare repository_ is one that isn't part of a working tree; it's used for sharing or backup. A bare repo is usually a directory with a name that ends in _.git_—for example, _project.git_.
    
- **Hash**: A number produced by a hash function that represents the contents of a file or another object as a fixed number of digits. Git uses hashes that are 160 bits long. One advantage to using hashes is that Git can tell whether a file has changed by hashing its contents and comparing the result to the previous hash. If the file time-and-date stamp is changed, but the file hash isn’t changed, Git knows the file contents aren’t changed.
    
- **Object**: A Git repo contains four types of _objects,_ each uniquely identified by an SHA-1 hash. A _blob_ object contains an ordinary file. A _tree_ object represents a directory; it contains names, hashes, and permissions. A _commit_ object represents a specific version of the working tree. A _tag_ is a name attached to a [[./202602102129 Commits i Conventional Commits|commit]].
    
- **Commit**: When used as a verb, _commit_ means to make a commit object. This action takes its name from commits to a database. It means you are committing the changes you have made so that others can eventually see them, too.
    
- **Branch**: A branch is a named series of linked commits. The most recent commit on a branch is called the _head_. The default branch, which is created when you initialize a repository, is called `main`, often named `master` in Git. The head of the current branch is named `HEAD`. Branches are an incredibly useful feature of Git because they allow developers to work independently (or together) in branches and later merge their changes into the default branch.
    
- **[[./202602102129 Treball amb repositoris remots i git push|Remote]]**: A remote is a named reference to another Git repository. When you create a repo, Git creates a remote named `origin` that is the default remote for push and pull operations.
    
- **Commands**, **subcommands**, and **options**: Git operations are performed by using commands like `git push` and `git pull`. `git` is the command, and `push` or `pull` is the subcommand. The subcommand specifies the operation you want Git to perform. Commands frequently are accompanied by options, which use hyphens (-) or double hyphens (--). For example, `[[202602102129 git reset|git reset]] --har`


## The Git command line
Several different GUIs are available for Git, including [[./202604101844 GitHub i el seu flux de treball|GitHub]] Desktop. Many programming editors, like Microsoft [Visual Studio Code](https://code.visualstudio.com/), also have an interface to Git. They all work differently and they have different limitations. None of them implement _all_ of Git's functionality.

The exercises in this module use the Git command line—specifically, Git commands executed in Azure Cloud Shell. However, Git's command-line interface works the same, no matter what operating system you're using. Plus, the command line lets you tap into _all_ of Git's functionality. Developers who see Git only through a GUI sometimes find themselves confronted with error messages they can't resolve, and they have to resort to the command line to get going again.



## Git and GitHub
As you work with Git, you might wonder about differences between the features it offers and the features offered on [GitHub](https://github.com/).

As mentioned earlier, Git is a distributed version control system (DVCS) that multiple developers and other contributors can use to work on a project. It provides a way to work with one or more local branches and then push them to a remote repository.

GitHub is a cloud platform that uses Git as its core technology. GitHub simplifies the process of collaborating on [[../11.atoms/202604101844 Eines de col·laboració de GitHub|projects]] and provides a website, more command-line tools, and overall flow that developers and users can use to work together. GitHub act s as the remote repository mentioned earlier.

Key features provided by GitHub include:

- Issues
- Discussions
- Pull requests
- Notifications
- Labels
- Actions
- Forks
- Projects

To learn more about GitHub, see the [Introduction to GitHub](https://learn.microsoft.com/en-us/training/modules/introduction-to-github) Microsoft Learn module or the [Getting started with GitHub](https://docs.github.com/free-pro-team@latest/github/getting-started-with-github) help documentation.



# When to commit?
Commit in a point in time where we feel comfortable with the code.
Commit often because you want to make sure that you make those saves, but we don't want to commit every single tiny little addition or subtraction to your code, for example if you want to fix a little thing, like a typo is not necessary to do a commit just for that, instead to that [[202510211931 Documentació de referència de Git#Add a modification on the last commit|GIT_docs#Add a modification on the last commit]]
# Who is making what commits or saves of the files
- Set username
	- `[[202604101844 Configuració inicial de Git|git config]] --global user.name "asoler"`
- Set email
	-  `git config --global user.email "aleixsoler64@gmail.com"`
- View the current config
	- `git config --list`
- Save a identity for a local project, or just a folder
	- `git config user.name "somename"`
	- `git config user.email "somemail"`
# Create a new repository
- `git init`
- `git init --initial-branch=main`
- `git init -b main`
# Git version
`git --version`
# Git help
>Remember, each command comes with its _own_ help page, too. You can find these help pages by typing `git <command> --help`. For example, `git commit --help` brings up a page that tells you more about the `git commit` command and how to use it.

`git --help`
# View status 
>`git status` displays the state of the working tree (and of the [[./202604101844 Estats dels fitxers a Git|staging area]]—we'll talk more about the staging area soon). It lets you see which changes are currently being tracked by Git, so you can decide whether you want to ask Git to take another snapshot

`git status`

# The primary states for a file in a Git repo

Within a git repository, a file can exist in several valid states as it goes through the version control process:

The primary states for a file in a Git repository are:

Untracked: An initial state of a file when it isn't yet part of the Git repository. Git is unaware of its existence.

Tracked: A tracked file is one that Git is actively monitoring. It can be in one of the following substates:

- Unmodified: The file is tracked, but it hasn't been modified since the last commit.
- Modified: The file has been changed since the last commit, but these changes aren't yet staged for the next commit.
- Staged: The file has been modified, and the changes have been added to the staging area (also known as the [[./202604101914 Índex de Git|index]]). These changes are ready to be committed.
- Committed: The file is in the repository's database. It represents the latest committed version of the file.

These states and substates are important to collaborating with your team to know where each and every commit is in the process of your project.

# Clone
>You can clone a repo no matter where it's stored, as long as you have a URL or path to point it to.
>
>`git clone` accepts a file system path; an [[./202510211931 Configuració de claus SSH per a Git|SSH]] path (for example, `git@example.com:alice/Cats`—you'll be familiar with this form if you've used Rsync or SCP); or a URL, typically one that starts with `file:`, `git:`, or `ssh`. The various forms are described in the documentation for `git clone`. In Unix and Linux, the cloning operation uses hard links, so it's fast and uses minimal space because only the directory entries need to be copied, not the files.

- `git clone ../somefolder/with_a_repo .`
	- Will clone the local folder the . folder
# Remote repositories

>When Git clones a repository, it creates a reference to the original repo that's called a _remote_ by using the name `origin`
>`origin` is the default location for Git to pull changes from and push changes to. `git pull` copies changes from the remote repository to the local one. The `git pull` command is very efficient because it copies only _new_ commits and objects, and then it checks them into your working tree.
>
>You pull from `origin` by using the `git pull` command. It's useful to compare `git pull` with other methods of copying files. The `scp` command copies everything. (`scp` is similar to the Unix `cp` command, except that the files being copied don't have to be on the same computer.) If there are 10,000 files in the remote directory, `scp` copies them all. A more efficient program called Rsync looks at every file in the local and remote directories and copies only the ones that are different. Rsync often is used for making backups, but it still has to hash every file unless the files have different sizes or creation dates.
>
>Git looks only at commits. It already knows the last commit that it got from the remote repository because it saved the list of commits. Then, Git tells the computer that it's copying from to send everything that changed, including the new commits and the objects they point to. Those commits and objects are bundled up in a file called a _pack_ and sent over in one batch. Finally, Git updates the working tree by unpacking all the objects that changed and merging them (if necessary) with the commits and objects in the working tree.

# Create pull requests (git request-pull)
>After another developer, like Alice, has cloned your repo and made some changes locally, they will want to incorporate those changes back into the original repo. It might seem like pushing those changes to the original repo is the right approach. However, a push to the original repo would fail because other users don't have permission to make changes to your repo. And that's as it should be. For now, you want to review incoming changes before merging them into the main code base.

- `git request-pull -p origin/main .`
	- refers to the `main` branch on the `origin` remote as `origin/main`.

This [[./202604091952 Traçabilitat de commits i pull requests|pull request]] is essentially the same thing as a pull request on GitHub

# Create a remote (git remote) and complete the pull request (git pull)

>As a project owner, you need to know how to merge pull requests. First, you use the `git remote` command to set up another developer's repo as a _remote_. Then, you use that remote for pulls and pull requests by using the `git pull` command.
>
>Behind the scenes, `git pull` is a combination of two simpler operations: `git fetch`, which gets the changes, and `git merge`, which merges those changes into your repository. In this case, the merge was _fast-forward_, meaning that Alice had your latest commit in their repository, so their commit could be added to the front of your history without any modification.

1. `git remote add add-here-a-remote-name-you-want ../some-folder-with-a-repo`
	- We are creating a remote named `add-here-a-....` that targets the `../some-folder...` project directory
2. `git pull add-here-a-remote-name-you-want main`
	- Notice that you have to specify a branch, `main`, in the pull command. Instead you can set an upstream URL for the branch

> Pulling directly from someone else's repository works, provided you're both on the same network. But, it's a clumsy process, and most collaborators aren't on the same network. It's better to set up a central repository that all collaborators can push to and pull from.
>
>When you tell your developer friend Bob about your project and Bob asks to participate, that's exactly what you decide to do—set up a central repository, which is also called a _bare repository_.

# Collaborate by using a shared repo([[../11.atoms/202604101844 Bare Repository|bare repository]])

What you need is a repository that doesn't have a working tree. A bare repository has several advantages over a working tree:
- Without a working tree, everybody can push changes without worrying about which branch is checked out.
- It's easy for Git to detect when another user has pushed changes that might conflict with yours.
- A shared repo scales to any number of developers. With a bare repo, you have to know only about the shared repo, and not about all the other collaborators from whom you might need to pull.
- By putting the shared repo on a server that you all can access, you don't have to worry about firewalls and permissions.
- You don't need separate accounts on the server because Git keeps track of who made each commit. (GitHub has millions of users who all share the `git` account. Everyone uses the Secure Shell (SSH) cryptographic network protocol, and users are distinguished by their public keys.)

## Create a bare repository
Creating a bare repo for sharing is easy:

1. Create a new directory named _Shared.git_ at the same level as the _Alice_ and _Cats_ directories to hold the bare repo:
    ```
    cd ..
    mkdir Shared.git
    cd Shared.git
    
    ```
The directory name isn't important, but we'll refer to it as the _Shared.git_ directory, or just the _shared_ directory, in these exercises.

Naming the directory _Shared.git_ follows the longstanding tradition of assigning bare repositories a name that ends in `.git` to distinguish them from working trees. It is a convention, but not a requirement.
    
2. Now, use the following command to create a bare repo in the shared directory:
```
git init --bare
```
3. When a repo is still bare, the `[[202602102129 git checkout|git checkout]]` command can't be used to set the name of the default branch. To accomplish this task, you can change the `HEAD` branch to point at a different branch; in this case, it's the `main` branch:
```
git symbolic-ref HEAD refs/heads/main
```
4. The next step is to get the contents of _your_ repo into the shared repo. Use these commands to return to the project directory where your repo is stored, set up an `origin` remote, and perform an initial push:
```
cd ../Cats
git remote add origin ../Shared.git
git push origin main
```
5. Check the output. The output should indicate success:
```
Counting objects: 12, done.
Delta compression using up to 2 threads.
Compressing objects: 100% (8/8), done.
Writing objects: 100% (12/12), 1.07 KiB | 0 bytes/s, done.
Total 12 (delta 1), reused 0 (delta 0)
To ../Shared.git
 * [new branch]      main -> main
```
6. You want `push` and `pull` to use the `main` branch of `origin` by default, as if you had made your repo by cloning it in the first place. But first, you need to tell Git which branch to track.
    ```
    git branch --set-upstream-to origin/main
    ```
7. Check for this output:
```
Branch main set up to track remote branch main from origin.
```
Git would complain if you try to run this command before the initial push, because the new repository had no branches. Git can't track a branch that doesn't exist. All Git is doing under the hood is looking in `.git/refs/remotes/origin` for a file named _trunk_.

## Set up for collaborators
The next step is for Bob to clone the bare repository, and then for Alice to set the origin in their repo to target the shared repo for pushes and pulls.

1. Create a directory named _Bob_ that's a sibling of the project directory, and then change to the _Bob_ directory:
```
cd ..
mkdir Bob
cd Bob
```
1. Now, clone the shared repo (be sure to include the period at the end of the command):
```
git clone ../Shared.git .
```
1. Currently, Alice's repo is configured to push to and pull from their own repo. Use the following commands to change to the _Alice_ directory and change `origin` to point to the shared repo:
```
cd ../Alice
git remote set-url origin ../Shared.git
```

## Begin collaborating

Now that Bob is set up to work on the website, Bob decides to add a footer to the bottom of the page. Let's take on Bob and Alice's persona for a few moments and learn the basics of collaboration.

1. Begin by going to the _Bob_ directory and working as Bob:
```
cd ../Bob
git config user.name Bob
git config user.email bob@contoso.com
```
1. Open _index.html_ and replace the `<hr>` element with this line (found at the end of the `<body>` element):
```
<footer><hr>Copyright (c) 2021 Contoso Cats</footer>
```
Then, save the file and close the editor.
3. Commit the changes and push to the remote origin:
```
git commit -a -m "Put a footer at the bottom of the page"
git push
```
4. Check the output. If you see a warning like the following example, don't worry. This warning just lets users know about a change to Git's default behaviors. If you'd like to make sure that you don't see this warning again, you can run `git config --global push.default simple`.
```
warning: push.default is unset; its implicit value has changed in
Git 2.0 from 'matching' to 'simple'. To squelch this message
and maintain the traditional behavior, use:

  git config --global push.default matching

To squelch this message and adopt the new behavior now, use:

  git config --global push.default simple

When push.default is set to 'matching', git will push local branches
to the remote branches that already exist with the same name.

Since Git 2.0, Git defaults to the more conservative 'simple'
behavior, which only pushes the current branch to the corresponding
remote branch that 'git pull' uses to update the current branch.

See 'git help config' and search for 'push.default' for further information.
(the 'simple' mode was introduced in Git 1.7.11. Use the similar mode
'current' instead of 'simple' if you sometimes use older versions of Git)
```
    
5. While Bob is editing the site, Alice is, too. Alice decides to add a nav bar to the page. This addition requires Alice to modify two files: _index.html_ and _site.css_. Begin by returning to the _Alice_ directory:
```
cd ../Alice
```
    
6. Now, open _index.html_ and insert the following line right after the `<body>` tag on line 8:
```
<nav><a href="./index.html">home</a></nav>
```
    
Then, save the file and close the editor.
    
7. Then, open _site.css_ in the _CSS_ folder and add the following line at the bottom:
```
nav { background-color: #C0D8DF; }
```
Save the file and close the editor.
    
8. Now, let's assume that Alice receives an e-mail from Bob saying that Bob made changes to the site. Alice decides to pull Bob's changes before committing their own. (If Alice had already committed their changes, they would have a different problem, which is discussed in another module.) Alice runs this command:
```
git pull
```
    
9. Check the output. From the output, it looks as if Git has prevented a problem:
```
remote: Counting objects: 3, done.
remote: Compressing objects: 100% (3/3), done.
remote: Total 3 (delta 2), reused 0 (delta 0)
Unpacking objects: 100% (3/3), done.
From ../Shared
   843d142..2cf6cbf  main     -> origin/main
Updating 843d142..2cf6cbf
error: Your local changes to the following files would be overwritten by merge:
		index.html
Please commit your changes or [[202602172132 git stash|stash]] them before you can merge.
Aborting
```
Git warns that the pull would overwrite Alice's version of _index.html_ and lose their changes. That's because Bob modified _index.html_, too. If Alice hadn't changed _index.html_, Git would have committed the merge.

1. Use a `[[202604091952 Comparació de canvis amb git diff|git diff]]` command to see what changes Bob made to _index.html_:
```
git diff origin -- index.html
```

11. Check the output. From the output, it's evident that Alice's changes and Bob's changes don't overlap. Now, Alice can _stash_ their changes.

`git stash` saves the state of the working tree and index by making a couple temporary commits. Think of the stash as a way to save your current work while you do something else, without making a "real" commit or affecting your repository history.

In reality, Alice should have stashed or committed their changes before they tried to pull. Pulling to a "dirty" working tree is risky, because it can do things from which you can't easily recover.

Use the following command to stash Alice's changes:

```
git stash
```
12. Check the output. It should look like this example:
```
Saved working directory and index state WIP on main: 95bbc3b Change background color to light blue
HEAD is now at 95bbc3b Change background color to light blue
```
    
13. Now, it's safe for Alice to pull, after which they can "pop" the stash, which is organized as a stack. (In fact, `git stash` is shorthand for `git stash push`. It's a lot like the stack where you put bills that you haven't gotten around to paying yet.) Run these commands:

```
git pull
git stash pop

```

Popping the stash merges the changes. If changes overlap, there might be a conflict. You can learn how to resolve those situations in a more advanced Git module from Microsoft Learn.

1. Check the output. Alice should see this output, which lets them know that the merge was successful and that their changes are back, but not yet staged for commit:

```
Auto-merging index.html
On branch main
Your branch is up-to-date with 'origin/main'.
Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git checkout -- <file>..." to discard changes in working directory)

		modified:   CSS/site.css
		modified:   index.html

no changes added to commit (use "git add" and/or "git commit -a")
Dropped refs/stash@{0} (0cfb7b75d56611d9fc6a6ab660a51f5582b8d9c5)
```

At this point, Alice can continue working or just commit and push their changes. Let's make another change as Alice by assigning footers the same style as nav bars.

15. Open _site.css_ in the _CSS_ folder and replace the third line—the one that styles `<nav>` elements—with this shared CSS rule. Then, as usual, save your changes and close the editor.

```
nav, footer { background-color: #C0D8DF; }
```

1. Now, commit the changes and push them to the shared repo:

```
git commit -a -m "Stylize the nav bar"
git push
```

The updated site is now in the shared repo.

17. Finish up returning to the project directory and doing a pull:
```
cd ../Cats
git pull

```

18. Open _index.html_ (the one in the project directory) to confirm that the changes made by both Bob and Alice are present in your local repo by. Verify that _index.html_ has the most up-to-date code:

```
<!DOCTYPE html>
<html>
  <head>
	<meta charset='UTF-8'>
	<title>Our Feline Friends</title>
	<link rel="stylesheet" href="CSS/site.css">
  </head>
  <body>
	<nav><a href="./index.html">home</a></nav>
	<h1>Our Feline Friends</h1>
	<p>Eventually we will put cat pictures here.</p>
	<footer><hr>Copyright (c) 2021 Contoso Cats</footer>
  </body>
</html>
```

19. At the moment, your repo and Alice's repo are synced, but Bob's repo is not. Finish up by getting Bob up to date, too:

```
cd ../Bob
git pull
```

All three repos are now in alignment. The shared repo is the single source of truth for all users, and all pushes and pulls are directed to the shared repo.

# Branches in Git

You're a web developer trying to learn more about Git for your job. You've created a simple HTML and CSS website that features cat photos to practice your Git skills, and you've been working on it with your friends, Alice and Bob.

As your project progresses, you realize that you'd like everyone to be able to work on more than one task at a time without getting in the way of another person's work. You need a way to keep everyone's work separate, so new development doesn't get in the way of existing bug fixes. In Git, _branches_ make this kind of collaboration easy.

The work done on a branch doesn't have to be shared, and it doesn't interfere with work done on other branches. Branches let you keep commits related to each topic together and isolated from other work, so changes made to a topic are easy to review and track.

Modern software development is done almost entirely in branches. The goal is to keep the main branch clean until the work is ready to check in. Then, you push your changes to the main branch, or better yet, submit a pull request to merge the changes.

An advantage Git has over earlier version control systems (VCSs) is that with Git, creating a branch is extremely fast; it amounts to writing a 40-character hash into a file under `.git/heads`. Switching branches is also fast, because Git stores whole files and unzips them instead of trying to reconstruct them from lists of changes. Merging in Git isn't _quite_ as simple, but it's straightforward and often completely automatic.

Let's learn what branches are, how they're used, and how they work.

## Branch structure and naming

A _branch_ is simply a chain of commits that branch off from the main line of development, like a branch on a tree.

If you're switching to Git from another VCS, you might be accustomed to slightly different terminology. The VCS Subversion names its default branch `trunk`, while Git names it `master`. You can rename the default branch, just as you can rename any other branch. In this module, we name the default branch `main`.

A branch usually starts with a commit on the default branch; in this case, on `main`. The branch grows a separate history chain as commits are added. Eventually, the changes in the branch are merged back into `main`. In this module, you'll learn to make commits in a branch, and merge them into the `main` branch.

Branches have names like `add-authentication` and `fix-css-bug`, and branches can have branches of their own. The ultimate goal is to let developers do what they need to do without stepping on one another, and to end up with a main branch that represents the best efforts of everyone involved.
## Create and [[./202602172132 git switch|switch]] branches (git branch and git checkout)

A common reason to create a new branch is to make changes to an existing feature. A branch for this purpose would commonly be called a _topic branch_ or _feature branch_.

You can create a new branch by using the `git branch` command. Switch between branches by using the `git checkout` command.

You've already encountered `checkout` as a way of replacing files in the working tree by getting them from the index. With no paths in the argument list, `checkout` updates _everything_ in the working tree and the index to match the specified commit—in this case, the head of the branch.

## Merge branches (git merge)

When you've finalized some work in a branch, perhaps a feature or a bug fix, you'll want to _merge_ that branch back into the main branch. You can use the `git merge` command to merge a specific branch into your current branch.

For example, if you were working in a branch named `my-feature`, the workflow would look like this example:

```
# Switch back to the main branch
git checkout main

# Merge my-feature branch into main
git merge my-feature

```

After using these commands and resolving any _merge conflicts_, all the changes from your `my-feature` branch would be in `main`.

### Exercise

`git clone ../Shared.git .`
`git config user.name Alice`
`git config user.email alice@contoso.com`
1. create a branch named `add-style`. Then, run the `git checkout` command to switch to that branch (make it the _current branch_).
```
git branch add-style
git checkout add-style
```
Or use the popular `checkout -b` option to create the branch and switch to it in a single command
`git checkout -b add-style`
2. Do some changes
3. Switch back to `main` and do a pull in case anyone else has made changes:
```
git checkout main 
git pull
```
4. Merge the `add-style` branch into the `main` branch
```
git merge --ff-only add-style 
git push
```
In this case, a fast-forward merge wasn't strictly necessary because the `main` branch had no changes, and Git would have merged the changes anyway. But using the `--ff-only` flag is a good practice because an `--ff-only` merge fails if `main` has changed.

## Resolve the merge conflict

Bob has a few options at this point. Bob can take one of these actions:

- Run the `git merge --abort` command to [[./202602172132 git restore|restore]] the `main` branch to what it was before the attempted merge. Run the `git pull` command to get Alice's changes. Then, create a new branch, make their changes, and merge their branch into the `main` branch. Last, they push their changes.
- Run the `git reset --hard` command to get back to where they were before they started the merge.
- Resolve the conflict manually by using information that Git inserts into the affected files.

Developers seem to prefer the last option. When Git detects a conflict in content versions, it inserts _both_ versions of the content into the file. Git uses special formatting to help you identify and resolve the conflict: left angle brackets `<<<<<<<`, double dashes (equal signs) \-, and right angle brackets `>>>>>>>`. The content above the line of dashes \- shows your changes in your branch. The content below the separator line shows the version of the content in the branch that you're trying to merge into.

----------



# What is GitHub?

**GitHub** is a cloud platform that uses Git as its core technology. It simplifies the process of collaborating on projects and provides a website, command-line tools, and overall flow that allows developers and users to work together. GitHub acts as the "remote repository" mentioned previously in the **Git** section.

Key GitHub features include:

- Issues
- Discussions
- Pull requests
- Notifications
- Labels
- Actions
- Forks
- Projects
## The GitHub flow

In addition to providing a platform for collaborative software development, GitHub also offers a workflow designed to optimize using its various features. While this unit offers a cursory overview of important platform components, we recommend that you first review [the GitHub flow](https://docs.github.com/get-started/quickstart/github-flow).
## Issues

**Issues** are where most of the communication between a project's consumers and development team occurs. You can create an _issue_ to discuss a broad set of topics, including bug reports, feature requests, documentation clarifications, and more. Once you've created an issue, you can assign owners, labels, projects, and milestones. You can also associate issues with pull requests and other GitHub items to provide future traceability.
## Notifications

As a collaborative platform, GitHub offers **notifications** for virtually every event that takes place within a given workflow. You can finely tune these notifications to meet your preferences. For example, you can subscribe to all issue creations and edits on a project, or you can just receive notifications for issues in which you're mentioned. You can also decide whether you receive notifications via email, web and mobile, or both. To keep track of all of your notifications across different projects, use the [GitHub Notifications dashboard](https://github.com/notifications).

## Branches

**Branches** are the preferred way to create changes in [the GitHub flow](https://guides.github.com/introduction/flow/). They provide isolation so that multiple people can simultaneously work on the same code in a controlled way. This model enables stability among critical branches, such as `main`, while allowing complete freedom for developers to commit any changes they need to meet their goals. Once the code from a branch is ready to become part of the `main` branch, you can merge it via pull request.
![[../_attachments/legacy/4.Archives (40-49)/49.Images/Pasted image 20231106211915.png|Pasted image 20231106211915]]
To learn more about GitHub branches, see [About branches](https://docs.github.com/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-branches).
## Commits

A **commit** is a snapshot of a change or changes to one or more files on a branch. Every time a commit is created, it's assigned a unique ID and tracked along with the time and contributor. This provides a clear audit trail for anyone reviewing the history of a file or linked item, such as an issue or pull request.

## Pull Requests

A **pull request** is the mechanism used to signal that the commits from one branch are ready to be merged into another branch. The developer submitting the **pull request** will often request one or more reviewers to verify the code and approve the merge. These reviewers have the opportunity to comment on changes, add their own, or use the pull request itself for further discussion. Once the changes are approved (if approval is required), the pull request's source branch (the compare branch) can be merged into the base branch.

## Labels

Labels provide a way to categorize and organize **issues** and **pull requests** in a repository. As you create a GitHub repository, several labels are automatically added for you. You can also create new ones.

Examples of Labels include:

- bug
- documentation
- duplicate
- help wanted
- enhancement
- question

## Actions

**GitHub actions** provide task automation and workflow functionality in a repository. You can use actions to streamline processes in your software-development lifecycle and implement continuous integration and continuous deployment (CI/CD).

GitHub Actions have the following components:

- **Workflows**: Automated processes added to your repository.
- **Events**: An activity that triggers a workflow.
- **Jobs**: A set of steps that execute on a runner.
- **Steps**: A task that can run one or more commands (actions).
- **Actions**: Standalone commands that you can combine into steps. You can combine multiple steps to create a job.
- **Runners**: Server that has the GitHub Actions runner application installed.
![[../_attachments/legacy/4.Archives (40-49)/49.Images/Pasted image 20231106212239.png|Pasted image 20231106212239]]
To learn more about GitHub actions, see [Understanding GitHub Actions](https://docs.github.com/actions/learn-github-actions/understanding-github-actions).

## Cloning and forking

GitHub provides multiple ways to copy a repository so that you can work on it.

- **Cloning a repository**: Cloning a repository makes a copy of the repository and its history on your local machine. If you have write access to the repository, you can push changes from your local machine to the remote repository (called the **origin**) as they're completed. To clone a repository, you can use the [`git clone [url]`](https://docs.github.com/en/free-pro-team@latest/github/using-git/getting-changes-from-a-remote-repository#cloning-a-repository) command or the GitHub CLI's [`gh repo clone [url]`](https://cli.github.com/manual/gh_repo_clone) command.
- **Forking a repository**: Forking a repository makes a copy of the repository in your GitHub account. The parent repository is referred to as the **upstream**, while your forked copy is referred to as the **origin**. Once you've forked a repository into your GitHub account, you can **clone** it to your local machine. Forking allows you to freely make changes to a project without affecting the original **upstream** repository. To contribute changes back to the upstream repository, you create a **pull request** from your forked repository. You can also run `git` commands to ensure that your local copy stays synced with the **upstream** repository.

When would you clone a repository versus fork a repository? If you're working with a repository and have write access, you can clone it to your local machine. From there, you can make modifications and push your changes directly to the **origin** repository.

If you need to work with a repository created by another owner such as `github/example` and don't have write access, you can fork the repository into your GitHub account, then clone the fork to your local machine. To see this visually, let's assume that your GitHub account is called `githubtraining`. Using the GitHub website, you can fork `github/example` or any other repository into your account. From there, you can clone the forked version of the repository to your local machine. The following image illustrates these steps:![[../_attachments/legacy/4.Archives (40-49)/49.Images/Pasted image 20231106212440.png|Pasted image 20231106212440]]
You can make changes to your local copy of `githubtraining/example`, then push them back to your remote **origin** repository (`githubtraining/example`). You can then submit these changes to the `github/example` **upstream** repository using a **pull request**, as shown in the following image:![[../_attachments/legacy/4.Archives (40-49)/49.Images/Pasted image 20231106212454.png|Pasted image 20231106212454]]
## GitHub Pages

**GitHub Pages** is a hosting engine that's built right into your GitHub account. By following a few conventions and enabling the feature, you can build your own static site generated from HTML and markdown code pulled directly from your repository.


# What are pull requests?

Now that we know what a commit is, let’s review a pull request.

A **pull request** is the mechanism used to signal that the commits from one branch are ready to be merged into another branch.

The team member submitting the **pull request** requests one or more reviewers to verify the code and approve the merge. These reviewers have the opportunity to comment on changes, add their own, or use the pull request itself for further discussion.

Once the changes have been approved (if approval is required), the pull request's source branch (the compare branch) is merged into the base branch.

# The GitHub flow

The GitHub flow can be defined as a lightweight workflow that allows for safe experimentation. You can test new ideas and collaboration with your team by using branching, pull requests, and merging.

Now that we know the basics of GitHub we can walk through the GitHub flow and its components.

1. The first step of the GitHub flow is creating a branch so that the changes, features, and fixes you create don't affect the main branch.
2. The second step is to make your changes. We recommend deploying changes to your feature branch before merging into the main branch. Doing so ensures the changes are valid in a production environment.
3. The third step is to create a pull request to ask collaborators for feedback. Pull request review is so valuable that some repositories require an approving review before pull requests can be merged.
4. Next is the fourth step of reviewing and implementing your feedback from your collaborators.
5. The fifth step, once you’re feeling great about your changes now it's time to get your pull request approved and merge it into the main branch.
6. The sixth and final step is to delete your branch. Deleting your branch signals your work on the branch is completed and prevents you or others from accidentally using old branches.

And that’s it, you’ve been through a GitHub flow cycle!
![[../_attachments/legacy/4.Archives (40-49)/49.Images/Pasted image 20231108200440.png|Pasted image 20231108200440]]
# Issues

GitHub Issues were created to track ideas, feedback, tasks, or bugs for work on GitHub.

Issues can be created in various ways, so you can choose the most convenient method for your workflow.

For the walk-through in the next portion, we'll go over how to create an issue from a repository but just know there are a myriad of ways. Here's a list of all the ways you can create issues from.

The different ways to create an issue from:

- a repository
- an item in a task list
- a note in a project
- a comment in an issue or pull request
- a specific line of code
- or a URL query
# Discussions

You can use GitHub Discussions to ask and answer questions, share information, make announcements, and conduct or participate in conversations about a project.

Discussions are for conversations that need to be accessible to everyone and aren't related to code. Discussions enable fluid, open conversation in a public forum.

In this section we are be going over:

- Enabling a discussion in your repository
- Creating a new discussion and various discussion categories

Let’s dive into enabling a discussion in your repository.
### Enabling a discussion in your repository
Repository owners and people with Write access can enable GitHub Discussions for a community on their public and private repositories. The visibility of a discussion is inherited from the repository the discussion is created in.

When you first enable GitHub Discussions, you're invited to configure a welcome post.
1. On GitHub.com, navigate to the main page of the repository.
2. Under your repository name, click (gear icon) Settings.
3. Scroll down to the "Features" section and click Setup discussions.
4. Under "Start a new discussion," edit the template to align with the resources and tone you want to set for your community.
5. Click Start discussion.

You're now ready to create a new discussion.

### Create a new discussion

Any authenticated user who can view the repository can create a discussion in that repository.

Similarly, since organization discussions are based on a source repository, any authenticated user who can view the source repository can create a discussion in that organization.

There are default categories 

|**Category**|**Purpose**|**Format**|
|---|---|---|
|📣 Announcements|Updates and news from project maintainers|Announcement|
|#️⃣ General|Anything and everything relevant to the project|Open-ended discussion|
|💡 Ideas|Ideas to change or improve the project|Open-ended discussion|
|🗳️ Polls|Polls with multiple options for the community to vote for and discuss|Polls|
|🙏 Q&A|Questions for the community to answer, with a question/answer format|Question and Answer|
|🙌 Show and tell|Creations, experiments, or tests relevant to the project|Open-ended discussion|

## Managing notifications and subscriptions

You can choose to receive ongoing updates about specific activity on GitHub.com through a subscription. Notifications are the updates that you receive for specific activity that you're subscribed to.

### Subscription options

You can choose to subscribe to notifications for:

- A conversation in a specific issue, pull request, or gist.
- All activity in a repository.
- CI activity, such as the status of workflows in repositories set up with GitHub Actions.
- Repository issues, pull requests, releases, security alerts, or discussions (if enabled).

In some instances, certain scenarios automatically subscribe you to conversations on GitHub. For example, opening a pull request or issue, commenting on a thread, and being assigned to an issue or pull request.

If you're no longer interested in a conversation, you can unsubscribe, unwatch, or customize the types of notifications you'll receive in the future.

If you are ever interested in issues that mention a certain user, you can use “mentions:” as the qualifier to find those specific issues.

## What are GitHub Pages?

To round out our journey of GitHub, let’s tackle GitHub pages.

You can use GitHub Pages to publicize and host a website about yourself, your organization, or your project directly from a repository on GitHub.com.

GitHub Pages is a static site hosting service that takes HTML, CSS, and JavaScript files straight from a repository on GitHub. Optionally, you can run the files through a build process and publishes a website.

Just edit and push your changes and voila, your project is live for the public in a visually organized way.

# Github copilot

>GitHub Copilot is the world's first at-scale AI developer tool that can help you write code faster with less work. GitHub Copilot draws context from comments and code to suggest individual lines and whole functions instantly.
>
>Research has found GitHub Copilot helps developers code faster, focus on solving bigger problems, stay in the flow longer, and feel more fulfilled with their work.
>
>Powered by OpenAI Codex, GitHub Copilot's generative pretrained language model is created by OpenAI. An extension is available for Visual Studio Code, Visual Studio, Neovim, and the JetBrains suite of integrated development environments (IDEs).

In recent research, GitHub and Microsoft have found that developers experience a significant productivity boost when working on real-world projects and tasks when using GitHub Copilot. In fact, in less than two years since its launch, developers have experienced the following while using GitHub Copilot:

- 46% of new code is now written by AI
- 55% faster overall developer productivity
- 74% of developers feel more focused on satisfying work

Developed in collaboration with OpenAI, GitHub Copilot is powered by OpenAI Codex, an AI system created by OpenAI. OpenAI Codex has broad knowledge of how people use code and is more capable than GPT-3 in code generation, in part because it was trained on a data set that includes a larger concentration of public source code.

## GitHub Copilot X
GitHub Copilot started a new age of software development as an AI pair programmer that keeps developers in the flow by autocompleting comments and code, but AI-powered autocompletion was just the starting point. GitHub Copilot X is the vision for the future of AI-powered software development adopting OpenAI's newest GPT-4 models.

GitHub Copilot X extends past the editor and into a readily accessible AI assistant throughout the entire development lifecycle.

Here are some features you can expect from GitHub Copilot X coming soon.

### A ChatGPT-like experience in your editor with GitHub Copilot Chat

Copilot X brings a chat interface to the editor that’s focused on developer scenarios and natively integrates with VS Code and Visual Studio. It recognizes what code a developer has typed, what error messages are shown, and it’s deeply embedded into the IDE. A developer can get in-depth analysis and explanations of what code blocks are intended to do, generate unit tests, and even get proposed fixes to bugs.
### Copilot for Pull Requests

This new functionality is powered by OpenAI’s new GPT-4 model, and adds support for AI-powered tags in pull-request descriptions through a GitHub app that organization admins and individual repository owners can install. These tags are automatically filled out by GitHub Copilot based on the changed code. Developers can then review or modify the suggested description.

### AI-generated answers about documentation

GitHub is launching GitHub Copilot for Docs, an experimental tool that uses a chat interface to provide users with AI-generated responses to questions about documentation, including questions developers have about the languages, frameworks, and technologies they're using.

### Copilot for the command line interface (CLI)

Next to the editor and pull request, the terminal is the place where developers spend the most time. However, even the most proficient developers need to scroll through many pages to remember the precise syntax of many commands. GitHub Copilot CLI can compose commands and loops, and throw around obscure find flags to satisfy your query.





# View the  logs
>The `[[202510211931 Visualització de l’historial amb git log|git log]]` command allows you to see information about previous commits. Each commit has a message attached to it (a commit message), and the `git log` command prints information about the most recent commits, like their time stamp, the author, and a commit message. This command helps you keep track of what you've been doing and what changes have been saved

- View all the information of each commit
	- `git log`
- View a simplified information
	- `git log --oneline`
- Limit the extraction
	- `git log -n2`
		- Will show only 2 commits

# View differences of my uncommited version with the current 
>The default is for `git diff` to compare the working tree to the index. In other words, it shows you all the changes that haven't been staged (added to Git's index) yet. To compare the working tree to the last commit, you can use `git diff HEAD`.

- `git diff`
- Command to compare differences between the latest commit and previous commit.
	- `git diff HEAD^`
		- Useless if you want to see the differences between the head and the previous commit

# Gitignore
File to add the type that we want Git to not track.
- Create a `.gitignore` file
- Adds the types to ignore, example:
	- `*.bak` <- Avoid backup files
	- `*~` <- Avoid temporary files
# Add files to be tracked
>`git add` is the command you use to tell Git to start keeping track of changes in certain files.
>
>The technical term is _staging_ these changes. You'll use `git add` to stage changes to prepare for a commit. All changes in files that have been added but not yet committed are stored in the _staging area_.

- Add any file that is not tracked by Git to the list of files that Git wants to track
	- `git add -A`
- Add all of the untracked files
	- git add .
# To commit or not commit
>After you've staged some changes for commit, you can save your work to a snapshot by invoking the `git commit` command.
>
>_Commit_ is both a verb and a noun. It has essentially the same meaning as when you commit to a plan or commit a change to a database. As a verb, committing changes means you put a copy (of the file, directory, or other "stuff") in the repository as a new version. As a noun, a commit is the small chunk of data that gives the changes you committed a unique identity. The data that's saved in a commit includes the author's name and e-mail address, the date, comments about what you did (and why), an optional digital signature, and the unique identifier of the preceding commit.

>There are many different ways to phrase commit messages, but a good guideline is to write the first line so that it says _what the commit does to the tree_. It's also common to capitalize the first letter, and to leave off the closing period to save space. Imagine that the first line of the message completes the sentence starting with "When pushed, this commit will..."
>
>A commit message can have multiple lines. The first line should have no more than 50 characters and should be followed by a blank line. Subsequent lines should have no more than 72 characters. These requirements aren't firm, and they harken back to the days of punch cards and "dumb" terminals, but they do make `git log` output look better.

- Commit a single file
	- `git commit index.html -m "Create an emprty index.html file"`
- Commit all added, modified or deleted files
	-  `git commit -a -m "Add a heading to index.html file"`
	- `git commit -am "Add something"`<- is a shortcut from the 1st point
# Track empty folder
- Create the folder
- Add the file `.git-keep` 
	- That is just to keep the structure of folder, because git does not track empty folder, so you can add a any file to keep track of the folder structure

# Add a modification on the last commit

>The ability to change history is one of Git's most powerful features. As with most power tools, you must use it carefully. In particular, it's a bad idea to change any commits that have been shared with another developer, or which were published in a shared repository, like GitHub.

- That last commit that we just did, I want to make an amedment and I don't event want to change the commit message, because is exactly the same
	- `git add --patch` <- Add what you need to add
	- `git commit --[[202602102129 git commit --amend|amend]] --no-edit`
		- The `--no-edit` option tells Git to make the change without changing the commit message. You can also use `--amend` to edit a commit message, to add files that were accidentally left out of the commit, or to remove files that were added by mistake.
# Recover from deleting a file
>`git checkout` updates files in the working tree to match the version in the index or in the specified tree.

- Ask git to check back out
	- `git checkout -- index.html`
		- the `--` in the argument list serves to separate the commit from the list of file paths. It's not strictly needed in this case, but if you had a branch named <file_name> (perhaps because that's the name of the file being worked on in that branch), `--` would prevent Git from getting confused
- Recover a tracked but not tracked currently file because you did [[202510211931 Documentació de referència de Git#Don't track a tracked file|GIT_docs#Don't track a tracked file]]
	- `git reset HEAD index.html`
		- This tell to Git, reset the tracking of the index.html file to the most recent commit or HEAD
	- `git checkout -- index.html`
		- Now we can checkout again

# How to [[./202602102129 git revert|revert]] to a commit that is not just the most recent, or how to undo a full commit changes
> `git checkout` works only in situations where the changes to undo are in the index. After you've committed changes, you need to use a different strategy to undo them. In this case, we can use `git revert` to revert our previous commit. It works by making _another_ commit that cancels out the first commit.

- Create a new commit that undoes everything that you just did in the current commit you are
	- `git revert --no-edit HEAD`
		- Will create a new commit with a message revert... and will have the reverted changes
		- We can use `git revert HEAD` to make a commit that's the exact _opposite_ of our last commit, undoing the previous commit while leaving all history intact. The `HEAD` part of the command just tells Git that we want to "undo" only the last commit.
- Undo a commit at any point in time
	- `git checkout hash-code .`
		- The `hash-code` is the commit hash you want to go to revert
		- The `.` mean I want all the content of this commit here
	- `git commit -am "Reverting back to blabla"`
		- You will do a new commit with the changes you have **now**

- As an aside, you can also remove the most recent commit by using the `git reset` command:
	- `git reset --hard HEAD^`
		- Git offers several types of resets. The default is `--mixed`, which resets the index but not the working tree; it also moves HEAD, if you specify a different commit. The `--soft` option moves `HEAD` only, and it leaves both the index and the working tree unchanged. This option leaves all your changes as "changes to be committed", as `git status` would put it. A `--hard` reset changes both the index and the working tree to match the specified commit; any changes that you made to tracked files are discarded
# Don't track a tracked file
Tell git that I don't want to track a tracked file
	- `git rm somefile`
		- This command deletes the file on your disk, but it also has Git record the file deletion in the index.






# TEMPORARY COMMITS
> Temporarily store modified, tracked files in order to change branches

- Save modified and staged changes
	- `git stash`
- List stack-order of stashed file changes
	- `git stash list`
- Write working from top of stash stack
	- `git stash pop`
- Discard the changes from top of stash stack
	- `git stash drop`


# INSPECT & COMPARE
> Examining logs, diffs and object information

- show the commit history for the currently active branch
	- `git log`
- show the commits on branchA that are not on branchB
	- `git log branchB..branchA`
- show the commits that changed file, even across renames
	- `git log --follow [file]`
- show the diff of what is in branchA that is not in branchB
	- `git diff branchB...branchA`
- show any object in Git in human-readable format
	- `git show [SHA]`


# Crear una nova branca

1. Posat a la branca master que toca `git checkout <nomdebranca>`
2. Fes un pull `git pull`
3. Crea una branca `git checkout -b <codiBranca>`

# Merge de branches

`git merge new-feature `


```bash
# Start a new feature 
git checkout -b new-feature main 
# Edit some files git add <file> 
git commit -m "Start a feature" 
# Edit some files 
git add <file> git commit -m "Finish a feature"
# Merge in the new-feature branch 
git checkout main 
git merge new-feature 
git branch -d new-feature
```

# Pull i merge

Un cop dins la carpeta on hi ha el repository que vols actualitzar:
1) `git pull`
	1) Actualitzarà el codi i les **branques**, _hauries de veure la nova branca vols afegir com amerge
2) `git merge origin/<la-branca-que-vols-actualitzar>`

#  Fetch i Cherry-pick

1) `git fetch`
2) `git cherry-pick <hash-del-commit>`

# Renombrar una branca

Fas checkout a la branca que li vols canviar el nom i tot seguit:
`git branch -m new-branch-name `


# Borrar branch

Fas checkout a una branca que no sigui la que vols borrar
`git branch -d <branch-name-to-delete`

# Com desfer branques
**Atenció** és un procés bruto no hauries de fer-lo casi mai

1. El primer pas es saber quans commits has de desfer `git log`
	1. Conta el numero de commits que hi ha que vulguis tirar enrera
2. Tirar enrera `git reset HEAD~<numero-de-commits-a-desfer>`


# COPY to CLIPBOARD
The other answers cover how to copy text from your buffer into the system clipboard. Another common operation is to copy text from another _register_ to the clipboard. For example, if you've already yanked some text into `"` (the default register), you might want to load that register into the clipboard.

You can do this with `:let`:

- `let @+=@"` — copies the default register into the clipboard
- `let @*=@"` — copies the default register into the X11 primary selection ("mouse clipboard")
- `let @+=@a` — copy from register `a` to the clipboard
- etc.

Note that this works for registers in general: `let @a=@b` copies register `b` to register `a`.